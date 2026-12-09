// Consistency checks for this repository. Run: node scripts/check.mjs
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const MCP_URL = "https://www.agentplanners.com/api/mcp";
const ISSUER = "https://www.agentplanners.com";
const problems = [];
const walk = (d) => readdirSync(d).flatMap((f) => (f === ".git" || f === "node_modules" || f === "dist" ? [] : statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(".").map((f) => f.replace(/\\/g, "/"));
const json = {};
for (const f of files.filter((f) => f.endsWith(".json"))) {
  try { json[f] = JSON.parse(readFileSync(f, "utf8")); } catch (e) { problems.push(`${f} does not parse: ${e.message}`); }
}
const cc = json["plugins/claude-code/agent-planners/.claude-plugin/plugin.json"];
const cx = json["plugins/codex/agent-planners/plugin.json"];
const ag = json["plugins/antigravity/agent-planners/plugin.json"];
const gem = json["gemini-extension.json"];
const reg = json["server.json"];
const cxMcp = json["plugins/codex/agent-planners/mcp.json"];
const urls = [
  json["plugins/claude-code/agent-planners/.mcp.json"]?.mcpServers?.["agent-planners"]?.url,
  cxMcp?.mcpServers?.["agent-planners"]?.url,
  json["plugins/antigravity/agent-planners/mcp_config.json"]?.mcpServers?.marketing?.serverUrl,
  gem?.mcpServers?.["agent-planners"]?.httpUrl,
  reg?.remotes?.[0]?.url,
];
if (!urls.every((u) => u === MCP_URL)) problems.push(`every server must point at ${MCP_URL}: ${JSON.stringify(urls)}`);
const versions = [cc?.version, cx?.version, ag?.version, gem?.version, reg?.version];
if (new Set(versions).size !== 1) problems.push(`versions disagree: ${JSON.stringify(versions)}`);
if (!/^\d+\.\d+\.\d+$/.test(String(cx?.version))) problems.push("the Codex / OpenAI plugin needs an explicit semantic version");
const skill = (p) => readFileSync(`plugins/${p}/agent-planners/skills/using-agent-planners/SKILL.md`, "utf8");
for (const host of ["codex", "antigravity"]) {
  if (skill(host) !== skill("claude-code")) problems.push(`using-agent-planners skill differs in ${host}`);
}
const videoSkill = (p) => readFileSync(`plugins/${p}/agent-planners/skills/make-video-ads/SKILL.md`, "utf8");
for (const host of ["codex", "antigravity"]) {
  if (videoSkill(host) !== videoSkill("claude-code")) problems.push(`make-video-ads skill differs in ${host}`);
}
if (!readFileSync("GEMINI.md", "utf8").includes(videoSkill("claude-code").replace(/^---\n[\s\S]*?\n---\n/, "").trim())) problems.push("GEMINI.md does not hold the make-video-ads skill");
const body = skill("claude-code").replace(/^---\n[\s\S]*?\n---\n/, "");
if (!readFileSync("GEMINI.md", "utf8").endsWith(body)) problems.push("GEMINI.md is not the skill's body");

// OpenAI's plugin directory (https://developers.openai.com/plugins/deploy/submission): the listing limits for public
// submission, OAuth on the one server entry, and the review cases (exactly five positive, three negative).
{
  const o = cx?.extensions?.["com.openai"] || {};
  const ui = o.interface || {};
  const len = (k, max) => { const v = ui[k]; if (typeof v !== "string" || !v.trim() || v.length > max) problems.push(`interface.${k} must be 1–${max} characters (${v == null ? "missing" : String(v).length})`); };
  len("displayName", 30); len("shortDescription", 30); len("longDescription", 4000); len("developerName", 80); len("category", 80);
  for (const k of ["websiteURL", "supportURL", "privacyPolicyURL", "termsOfServiceURL"]) {
    if (typeof ui[k] !== "string" || !/^https:\/\/[^\s@#]+$/.test(ui[k]) || ui[k].length > 1024) problems.push(`interface.${k} must be an https URL (≤ 1024)`);
  }
  if (ui.supportURL !== `${ISSUER}/support`) problems.push(`interface.supportURL must be ${ISSUER}/support`);
  if (!Array.isArray(ui.capabilities) || ui.capabilities.length > 20 || ui.capabilities.some((c) => typeof c !== "string" || !c || c.length > 120)) problems.push("interface.capabilities: at most 20 labels of at most 120 characters");
  const prompts = Array.isArray(ui.defaultPrompt) ? ui.defaultPrompt : [ui.defaultPrompt].filter(Boolean);
  if (prompts.length > 3 || prompts.some((p) => typeof p !== "string" || p.length > 128) || new Set(prompts).size !== prompts.length) problems.push("interface.defaultPrompt: up to three unique prompts of at most 128 characters");
  if (ui.brandColor && !/^#[0-9A-Fa-f]{6}$/.test(ui.brandColor)) problems.push("interface.brandColor must be #RRGGBB");
  for (const k of ["logo", "composerIcon"]) {
    const p = ui[k];
    if (typeof p !== "string" || !p.startsWith("./assets/")) { problems.push(`interface.${k} must be a ./assets/ path`); continue; }
    const file = `plugins/codex/agent-planners/${p.slice(2)}`;
    if (!existsSync(file)) { problems.push(`${file} is missing`); continue; }
    const png = readFileSync(file);
    if (png.readUInt32BE(0) !== 0x89504e47) { problems.push(`${file} is not a PNG`); continue; }
    const w = png.readUInt32BE(16), h = png.readUInt32BE(20);
    if (w !== h || w < 48 || w > 4096) problems.push(`${file} must be square, 48–4096 px (${w}×${h})`);
  }
  if ((cx?.keywords || []).length > 25) problems.push("at most 25 keywords");
  if (cx?.name?.length > 64 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(cx?.name || "")) problems.push("name: ≤ 64 characters of lowercase letters, numbers and single hyphens");
  if ("apps" in o || "hooks" in o) problems.push("an uploaded plugin may not declare apps (.app.json) or lifecycle hooks");
  const servers = Object.entries(cxMcp?.mcpServers || {});
  if (servers.length !== 1) problems.push("plugin-level review cases need exactly one MCP server");
  for (const [name, s] of servers) {
    const a = s?.extensions?.["com.openai"]?.auth || {};
    if (s.type !== "streamable-http" || s.url !== MCP_URL) problems.push(`mcp.json ${name}: a streamable-http server at ${MCP_URL}`);
    if (s.headers && Object.keys(s.headers).length) problems.push(`mcp.json ${name}: no headers (public submissions take no fixed keys)`);
    if (a.type !== "oauth" || a.authorizationUrl !== `${ISSUER}/oauth/authorize` || a.tokenUrl !== `${ISSUER}/oauth/token`) problems.push(`mcp.json ${name}: auth needs type oauth, authorizationUrl and tokenUrl on our host`);
    if (a.client?.mode !== "cimd" || Object.keys(a.client || {}).join() !== "mode") problems.push(`mcp.json ${name}: client is { mode: "cimd" } only`);
  }
  if (cxMcp?.extensions) problems.push("mcp.json: auth belongs on the server entry, not at the top level");
  const cases = o.review?.test_cases || {};
  const pos = cases.positive || [], neg = cases.negative || [];
  if (pos.length !== 5 || neg.length !== 3) problems.push(`review needs exactly 5 positive and 3 negative cases (${pos.length}/${neg.length})`);
  for (const c of pos) if (!c.description || !c.prompt || !c.tools_triggered || !c.expected_behavior || c.description.length > 4000) problems.push(`positive case "${c.description || "?"}" needs description, prompt, tools_triggered and expected_behavior`);
  for (const c of neg) if (!c.description || !c.prompt) problems.push(`negative case "${c.description || "?"}" needs description and prompt`);
  if (!("demo_recording_url" in (o.review || {}))) problems.push("review.demo_recording_url: keep the field (null until the owner records the walkthrough)");
  else if (o.review.demo_recording_url !== null && !/^https:\/\//.test(o.review.demo_recording_url)) problems.push("review.demo_recording_url must be an https URL or null");
  if (JSON.stringify(o).match(/test_credentials|reviewer_instructions/)) problems.push("the package may not carry test_credentials or reviewer_instructions");
}

// No credential anywhere. Built from pieces so this file does not match its own pattern.
const CREDENTIAL = new RegExp([
  "ap" + "_live_[0-9a-f]{8}", "apo" + "_(at|rt|cs)_[A-Za-z0-9_-]{12}", "Bear" + "er [A-Za-z0-9]{12}",
  "s" + "k-[A-Za-z0-9]{20}", "g" + "hp_[A-Za-z0-9]{20}", "xo" + "x[bpa]-[0-9A-Za-z-]{10}", "AK" + "IA[0-9A-Z]{16}", "ya" + "29\\.[0-9A-Za-z_-]{20}",
  "E" + "AA[A-Za-z0-9]{30}", "whs" + "ec_[A-Za-z0-9]{12}", "-----BEGIN [A-Z ]*PRIVATE KEY-----",
].join("|"));
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const ALLOWED_EMAIL = /@(agentplanners\.com|example\.com)$/i;
for (const f of files.filter((f) => !/\.(png|jpe?g|webp)$/.test(f))) {
  const text = readFileSync(f, "utf8");
  if (CREDENTIAL.test(text)) problems.push(`${f} looks like it holds a credential`);
  if (/^(examples|guides|prompts|templates)\//.test(f)) {
    for (const m of text.match(EMAIL) || []) if (!ALLOWED_EMAIL.test(m)) problems.push(`${f} holds an e-mail address (${m.replace(/^[^@]{2}[^@]*/, (s) => s.slice(0, 2) + "…")})`);
  }
}

// Every tool a guide, prompt, template or example names must exist in the server's catalogue today
// (scripts/known-tools.json — generated by the Agent Planners app from its own catalogue).
{
  const known = new Set(JSON.parse(readFileSync("scripts/known-tools.json", "utf8")).tools);
  const FIXED = /^(describe|list|get|create|search|call|send|stop|retry|continue|export|raw)_[a-z_]+$/;
  let named = 0;
  for (const f of files.filter((f) => /^(README\.md|examples\/|guides\/|prompts\/|templates\/)/.test(f) && /\.(md|mjs|py)$/.test(f))) {
    const text = readFileSync(f, "utf8");
    for (const m of text.matchAll(/`([a-z0-9]+(?:_[a-z0-9]+)*__[a-z0-9_]+|[a-z_]+)`/g)) {
      const t = m[1];
      if (!t.includes("__") && !FIXED.test(t)) continue;
      named++;
      if (!known.has(t)) problems.push(`${f} names a tool that does not exist: ${t}`);
    }
  }
  if (named < 40) problems.push(`the guides, prompts and templates name only ${named} tools — the scan is not reading them`);
}

if (problems.length) { console.error(problems.map((p) => `✗ ${p}`).join("\n")); process.exit(1); }
console.log(`✓ ${Object.keys(json).length} JSON files, one MCP URL, version ${versions[0]}, skills and GEMINI.md in sync, OpenAI listing limits met, no credential, every named tool exists`);
