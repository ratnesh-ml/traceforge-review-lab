# Contributing to TraceForge Review Lab

TraceForge is a small learning project maintained by Ratnesh Pratap Singh. Useful contributions are bounded, reproducible improvements to the typed trace schema, deterministic evaluator, local UI, tests, or documentation.

Before opening an issue or pull request, please check the existing scope boundary in the README. This repository intentionally does not ingest production telemetry, call LLMs, store credentials, or decide whether an agent should be released.

For a code change, please keep the change focused, add or update a test when evaluator behavior changes, and run:

```bash
pnpm check
pnpm test
pnpm build
```

Do not include customer traces, credentials, personal data, or proprietary tools in an issue, fixture, screenshot, or pull request. Synthetic, minimal reproduction traces are preferred.
