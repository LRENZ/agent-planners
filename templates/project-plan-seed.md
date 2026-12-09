# Project plan seed

**For:** turning a launch brief into a scheduled, monitored plan. **Creates a project — queued for approval; nothing runs until it is activated.**

## Tools

- `projects__create` — the project: name, goal, dates, accounts, budget, KPIs
- `projects__generate_plan` — a plan of dated and recurring items from the brief
- `projects__status`, `projects__calendar` — the plan and its dates
- `projects__activate` — starts the schedules and the overseer (a separate, explicit step)

## Brief to fill in

- Product / offer: [ ]
- Dates: [start] → [end], time zone [ ]
- Platforms and accounts: [ ]
- Budget: [amount, currency]
- KPI: [target CPA or ROAS, or leads]
- Must not happen: [e.g. no budget increases above 20 %, no new campaigns on weekends]

## Steps

1. `projects__create` with the brief (it waits for approval if your connection queues changes).
2. `projects__generate_plan`; show every item with its date, kind and what it will do.
3. `projects__calendar` for the launch month.
4. Activate only when the person says so: `projects__activate`.

## Output

The plan as a dated list and calendar. Every platform change the project later proposes still waits for approval unless the project was set to auto-approve in the app.
