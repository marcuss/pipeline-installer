# pipeline-installer

> Install autonomous AI dev pipelines into your codebase in 30 minutes. Your engineers become tech leads. Your agents ship features end-to-end.

**Status:** 🚧 v0 — repo skeleton. Implementation pending; tracked in [war-room EPIC #49](https://github.com/marcuss/war-room/issues/49).

---

## What it will do (v1)

```bash
npm install -g @marcuss/pipeline-installer

pipeline-installer init <owner>/<repo>          # interactive config
pipeline-installer install --repo <owner>/<repo># full install
pipeline-installer smoke --repo <owner>/<repo>  # verify end-to-end
```

After install, your repo gets:
- 4 lifecycle labels (`reported`, `in-progress`, `<your-name>-turn`, `done`)
- 4 GitHub Actions workflows (pickup, review, merge, sync-project)
- 2 Claude agents (developer + reviewer) running on your self-hosted runner
- A pre-built SETUP.md runbook for the manual steps

Each `reported` issue → picked up by developer agent → opens PR → reviewed by reviewer agent → squash-merged automatically.

## Who it's for

✅ Seed to Series-A startups, 3-15 engineers, working production codebase
✅ Vertical SaaS (fintech, healthtech, legaltech, HR, supply chain, productivity)
✅ Has a Claude subscription
✅ Comfortable running self-hosted GitHub Actions runners

❌ NOT for: AI infrastructure / agent platforms / coding tool companies (you're competitors)
❌ NOT for: pre-product, pre-revenue, no codebase

## Roadmap

See [war-room EPIC #49](https://github.com/marcuss/war-room/issues/49) for the full sub-issue breakdown.

**v1 (must-have, blocks first paid customer):**
- Pre-flight checks (#50)
- CLI scaffold (#51)
- Config model (#52)
- Label creation (#53)
- Workflow YAML generation w/ all lessons baked in (#54)
- Agent prompt generation (#55)
- SETUP.md generation (#56)
- Smoke test runner (#57)
- README + docs (#58)

**v2 (after 2-3 customers):**
- GH Project v2 setup (#59)
- Telegram integration (#60)
- npm distribution (#61)

**Go/no-go:**
- First customer install (#62)

## Architecture

```
pipeline-installer/
├── bin/pipeline-installer       # CLI entry (#!/usr/bin/env node)
├── src/
│   ├── cli.ts                   # commander root, command registration
│   ├── commands/
│   │   ├── init.ts              # interactive config generator
│   │   ├── preflight.ts         # 6-check pre-flight (#50)
│   │   ├── install.ts           # orchestrates full install
│   │   ├── smoke.ts             # smoke test runner (#57)
│   │   └── setup-runner.ts      # self-hosted runner registration helper
│   └── lib/
│       ├── config.ts            # config schema + loader (#52)
│       ├── preflight.ts         # check implementations (#50)
│       ├── labels.ts            # label creation (#53)
│       ├── workflows.ts         # workflow YAML emitter (#54)
│       ├── agents.ts            # agent prompt emitter (#55)
│       ├── setup-doc.ts         # SETUP.md emitter (#56)
│       ├── project.ts           # GH Project v2 (v2 / #59)
│       ├── smoke.ts             # smoke test polling (#57)
│       └── gh.ts                # gh CLI wrapper
├── templates/
│   ├── workflows/
│   │   ├── pickup.yml.tmpl
│   │   ├── review.yml.tmpl
│   │   ├── merge.yml.tmpl
│   │   └── sync-project.yml.tmpl
│   ├── agents/
│   │   ├── developer.md.tmpl
│   │   └── reviewer.md.tmpl
│   └── setup.md.tmpl
├── docs/
│   ├── architecture.md
│   ├── troubleshooting.md
│   └── customizing-agents.md
├── tests/
└── package.json
```

## Lessons from prior pipeline build (2026-05-02)

The first manual install of this pipeline (in [marcuss/war-room](https://github.com/marcuss/war-room)) took 6 hours due to 6 distinct bugs. THIS installer bakes the fixes into templates so customer installs hit zero of them. See [the learnings doc](https://github.com/marcuss/war-room/blob/main/RUNWAY.md) for the full debug.

## Pricing model (consulting)

Want help installing this in your codebase or running it for the first 90 days?
[Book a discovery call →](https://marcuss.pro)

Standard engagement: $5,000 setup + $3,000/month for 90 days while your team ramps.

## License

MIT — see [LICENSE](LICENSE).

## Credits

Patterns derived from [Nextasy](https://github.com/Nextasy-Apps-LLC/nextasy)'s production agent pipeline.
