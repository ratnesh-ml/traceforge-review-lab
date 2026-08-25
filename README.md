# TraceForge Review Lab

**Live demo:** [traceforge-review-lab-ratnezhsingh-6317.vercel.app](https://traceforge-review-lab-ratnezhsingh-6317.vercel.app)

TraceForge Review Lab is an original, **local-first agent-trajectory evaluation console**. I built it to practise a question that sits between an agent demo and a production system: if an agent reaches an answer, how do I inspect the path it took before I trust the outcome?

The app loads original synthetic traces, evaluates them with visible deterministic rules, and produces a **Release**, **Review**, or **Hold** discussion prompt. It is not a live observability platform, does not call an LLM, and does not claim to approve any production agent.

## What I built

| System surface | What it does |
| --- | --- |
| Typed trace schema | Represents plans, retrieval, tool calls, and answer steps with explicit duration, status, tool, argument-shape, and citation-count fields. |
| Deterministic policy engine | Checks terminal completion, step and latency budgets, a local tool allow-list, argument shape, expected tool path, and answer citation coverage. |
| Trace review console | Lets a reviewer open each ordered step, inspect the gate matrix, tune a local policy, and compare the same policy across traces. |
| Local import/export | Reads a compatible JSON trace in the browser and writes an inspectable Markdown review report without a server. |
| Local review ledger | Keeps up to five review snapshots in browser storage with the decision, score, and local policy name. |
| Quality gates | Includes unit tests for compliant, critical-failure, and review-only scenarios plus a Node 22 validation workflow. |

## Run locally

```bash
pnpm install
pnpm dev
```

For the checks used by CI:

```bash
pnpm check
pnpm test
pnpm build
```

## Scope boundary

All bundled traces are original synthetic fixtures. The evaluator is intentionally small and deterministic: it checks only the fields in its typed schema. It does **not** judge natural-language truthfulness, retrieve external evidence, monitor an agent, ingest production telemetry, store credentials, or authorize a release.

## Contributing

Small, reproducible improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md), run `pnpm check && pnpm test && pnpm build`, and keep proposed traces synthetic and free of secrets or customer data.

## License

MIT. See [LICENSE](LICENSE).
