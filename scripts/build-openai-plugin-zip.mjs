// Builds the ZIP OpenAI's plugin upload takes (https://platform.openai.com/plugins): the portable Agent Plugins
// package from plugins/codex/agent-planners with plugin.json, mcp.json, skills/ and assets/ at the ZIP root —
// no .codex-plugin wrapper, no hooks, no .app.json. Zero dependencies (Node 18+): a plain ZIP with deflate.
// Run: node scripts/build-openai-plugin-zip.mjs   → dist/agent-planners-openai-plugin.zip
import { readFileSync, readdirSync, statSync, mkdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { deflateRawSync } from "node:zlib";

const SRC = "plugins/codex/agent-planners";
const OUT = "dist/agent-planners-openai-plugin.zip";
const ROOT_FILES = ["plugin.json", "mcp.json"];
const ROOT_DIRS = ["skills", "assets"];

const walk = (d) => readdirSync(d).sort().flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const entries = [
  ...ROOT_FILES.map((f) => join(SRC, f)),
  ...ROOT_DIRS.flatMap((d) => walk(join(SRC, d))),
].map((p) => ({ name: relative(SRC, p).replace(/\\/g, "/"), data: readFileSync(p) }));

for (const top of readdirSync(SRC)) {
  if (![...ROOT_FILES, ...ROOT_DIRS].includes(top)) throw new Error(`${SRC}/${top} would be left out of the ZIP — add it to the build or remove it`);
}

const CRC_TABLE = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

// A fixed timestamp (2026-01-01 00:00) so the same sources give the same bytes.
const DOS_TIME = 0, DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;
const locals = [], centrals = [];
let offset = 0;
for (const e of entries) {
  const name = Buffer.from(e.name, "utf8");
  const deflated = deflateRawSync(e.data, { level: 9 });
  const useDeflate = deflated.length < e.data.length;
  const body = useDeflate ? deflated : e.data;
  const crc = crc32(e.data);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6);
  local.writeUInt16LE(useDeflate ? 8 : 0, 8); local.writeUInt16LE(DOS_TIME, 10); local.writeUInt16LE(DOS_DATE, 12);
  local.writeUInt32LE(crc, 14); local.writeUInt32LE(body.length, 18); local.writeUInt32LE(e.data.length, 22);
  local.writeUInt16LE(name.length, 26); local.writeUInt16LE(0, 28);
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(20, 4); central.writeUInt16LE(20, 6); central.writeUInt16LE(0x0800, 8);
  central.writeUInt16LE(useDeflate ? 8 : 0, 10); central.writeUInt16LE(DOS_TIME, 12); central.writeUInt16LE(DOS_DATE, 14);
  central.writeUInt32LE(crc, 16); central.writeUInt32LE(body.length, 20); central.writeUInt32LE(e.data.length, 24);
  central.writeUInt16LE(name.length, 28); central.writeUInt32LE(offset, 42);
  locals.push(local, name, body);
  centrals.push(central, name);
  offset += local.length + name.length + body.length;
}
const centralBuf = Buffer.concat(centrals);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
end.writeUInt32LE(centralBuf.length, 12); end.writeUInt32LE(offset, 16);
mkdirSync("dist", { recursive: true });
writeFileSync(OUT, Buffer.concat([...locals, centralBuf, end]));
console.log(`✓ ${OUT}: ${entries.length} files — ${entries.map((e) => e.name).join(", ")}`);
