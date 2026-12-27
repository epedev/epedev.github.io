---
title: "Shipping VulnSight with a five-person team under a hard deadline"
date: "2026-10-16"
excerpt: "How I scoped, split, and integrated a modular web vulnerability scanner for INSA Summer Camp when only part of the team was active."
image: "blog/vulnsight-report.jpg"
tags: ["vulnsight", "teamwork", "python", "appsec"]
---

VulnSight was our Group 3 graduation project for INSA Summer Camp, with a hard deadline of Tikimt 5 (October 15, 2026). We built it as an ethically constrained, modular CLI web vulnerability scanner (`github.com/epedev/VulnSightz`) to run alongside the defensive Mini SOC track.

The technical goal was straightforward: combine explicit authorization, same-origin reconnaissance, multi-class vulnerability detection, and structured reporting in one CLI. The harder part was coordinating five people to ship a working pipeline on time.

## Scoping and splitting the work

We pitched the scanner at a beginner-to-moderate level so every member could own a self-contained module without needing to understand the entire codebase on day one. I took the **reconnaissance crawler (`Crawler/`)** and the **integration/test target**, and assigned the remaining modules by teammate strength:

| Module | Path | Contract |
| --- | --- | --- |
| Reconnaissance | `Crawler/` | `run_crawler_module(...)` → `crawl_map.json` v1.0 |
| XSS | `xss_module/` | `run_xss_module(...)` consuming `crawl_map.json` |
| Injection | `sqli_&_command_module/` | `check_local_target(base_url)` → `ScanResult` |
| Access control | `access_control_module/` | `check_local_target(base_url)` → `ScanResult` |
| Security hygiene | `misconfig_module/` | `check_local_target(base_url, crawl_map)` |
| Reporting | `reporting_module/` | `run_report_module(...)` → HTML / MD / PDF / JSON |

Instead of letting everyone invent their own output format, we defined two shared contracts:

```text
Authorize (scope) -> Crawler (crawl_map.json v1.0) -> Detectors (ScanResult / Finding) -> Reporting
```

1. **Crawler output (`crawl_map.json` v1.0):** `Crawler/crawler/schema.py` validates `version`, `target`, `pages[]`, `forms[]` (including `renders_to` hints for stored XSS), and `endpoints[]`.
2. **Detector output (`ScanResult` / `Finding`):** Every detector emits a uniform `Finding` structure separating **severity** (technical impact), **confidence** (strength of evidence), and **verification_status** (`confirmed`, `probable`, `candidate`).
3. **Fault isolation in the orchestrator:** `vulnsight/orchestrator.py` runs each module independently so a single module failure preserves findings from the other modules and marks scan coverage as partial instead of crashing the run.

## Handling uneven activity

When we initialized the GitHub repository, only three of the five team members were actively committing. Waiting for everyone to sync up would have missed the Tikimt 5 deadline.

To keep the active teammates unblocked, I stepped in to build the missing glue and unblock the pipeline:

- **Fail-closed scope enforcement:** I implemented `ScopeController` in `Crawler/crawler/scope.py` so the crawler refuses to follow out-of-scope redirects, blocks cloud metadata hosts (`169.254.169.254`), and blocks loopback/private IPs unless explicitly opted in with `--allow-loopback`.
- **A shared local test target (`vulnerable-target-app/`):** I built a deliberately vulnerable Flask app on `127.0.0.1:5001` and distributed it to the team so anyone working on XSS, SQLi, command injection, or IDOR had a deterministic target to scan locally.
- **Covering gaps:** Where modules were stalled or missing, I wrote the scaffolding and integration wiring myself so the CLI (`vulnsight scan`) worked end-to-end before the graduation presentation.

## What testing on our own app does—and does not—prove

Testing a scanner only against a vulnerable Flask app we wrote ourselves is marking our own exam. It proves the pipeline runs end-to-end, that `crawl_map.json` flows into `xss_module` and `misconfig_module`, and that `reporting_module` normalizes findings into OWASP Top 10:2025 categories and generates HTML/Markdown/PDF/JSON reports.

It does **not** prove generalizable detection quality. As documented in the repo's `README.md` and `CHANGELOG.md`:

- Several detectors (SQLi, command injection, access control) were lab-tuned for common training routes (`/login`, `/ping`, `/profile/{id}`, `/admin`), while unseen targets fall back to crawl-map discovery with partial coverage.
- Reflection alone is not confirmed XSS, and identifier changes alone are not confirmed IDOR—which is why `reporting_module` records `verification_status` and an explicit `limitations` section in every report instead of overclaiming certainty.

## What I would do differently next time

- **Lock the interface in CI from day one:** Run schema validation (`validate_crawl_map`) and `ScanResult` contract tests on every pull request so module drift is caught immediately.
- **Measure false positives early:** Add negative-control targets (clean routes that look similar to vulnerable ones) alongside the vulnerable lab so precision is tested, not just recall.
- **Keep a clear ownership trail:** Require small, scoped PRs per module so every teammate's contribution and review history is visible in git history.
