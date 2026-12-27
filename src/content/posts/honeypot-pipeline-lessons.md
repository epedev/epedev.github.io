---
title: "What 14,307 honeypot requests taught me about my own labeler"
date: "2026-12-19"
excerpt: "I built a pipeline to collect and label attack traffic. The most useful result was learning how wrong my labels were."
image: "blog/attack-category-breakdown.png"
tags: ["honeypot", "threat-intel", "postgres", "lessons"]
---

I built a pipeline that collects HTTP requests from an internet-facing decoy, labels them, and puts them in Grafana. The attack data was interesting. The more useful result was finding out how much my own labeling logic was lying to me.

## What it is, and what it is not

A Flask decoy on a cloud VM writes each request as a JSON line. A home server pulls that log over SSH every five minutes, normalizes each line, applies rule-based labels, and inserts the result into Postgres. Grafana reads from Postgres.

```text
decoy (cloud VM) -> rsync over SSH, every 5 min -> normalize -> label -> Postgres -> Grafana
```

I called it a "Honeypot Intelligence Platform." That name oversells it. There is no enrichment, no campaign grouping, and no payload or IOC extraction. It is a log collection and labeling pipeline, and the labels are heuristic. Everything below should be read with that in mind.

## The failure that mattered most

An early version kept the Postgres connection string in two places: my interactive shell profile and the environment file the systemd service loaded. They drifted apart, and ingestion failed silently for more than 13 hours.

The fix was boring: one `chmod 600` environment file loaded explicitly, with the systemd path treated as the source of truth, not my shell. The real fix was a dead-man's-switch alert that fires when no new data arrives. An empty dashboard looks the same as a quiet internet, so a pipeline has to report its own silence.

## What the data says, and what it doesn't

This is a hand-copied snapshot from one point in time, not live output.

| Category | Count | Share |
| --- | --- | --- |
| sensitive_file_disclosure | 5,673 | 39.7% |
| unknown | 2,906 | 20.3% |
| scanner_fingerprint | 2,888 | 20.2% |
| rce_attempt | 1,518 | 10.6% |
| credential_access | 497 | 3.5% |
| known_cve_probe | 320 | 2.2% |
| info_disclosure | 207 | 1.4% |
| infra_recon | 114 | 0.8% |
| idor_probe | 98 | 0.7% |
| cve_2024_4577_rce | 86 | 0.6% |

These are raw request counts. One noisy scanner can dominate a category, so this table says nothing about how many distinct attackers there were. The deduplication hash is also too narrow, so some real requests were silently dropped and the true totals are, if anything, higher.

## Where my labeler was wrong

**It only looks at the path.** Method, body and user agent are never inspected. The one exception is a query-string check for CVE-2024-4577.

**The category names promise more than the evidence.** The names describe what a scanner asked for, not what happened. Nothing was disclosed or accessed.

- `credential_access` means a request to a path like `/admin` or `/login`. No credentials are examined.
- `idor_probe` means any path containing `/api/`. A single request cannot demonstrate an IDOR attempt. The honest name is "API path hit."

**The 20% "unknown" is not irreducible noise.** I assumed it was. Testing the labeler showed it returns `unknown` for some of the most common probes on the internet: `/wp-login.php`, `/phpmyadmin/`, `/xmlrpc.php` and `/HNAP1/`. It also fails on trivial variants like `/.ENV` and the URL-encoded `/%2e%65nv`, because matching is case-sensitive and nothing decodes the path first. Part of that 20% is my coverage gap, not the internet.

**Substring matching collides.** The keyword fallback uses substrings like `auth` and `rsa`, which match unrelated paths such as `/authors`. Rules are first-match-wins, so `/api/admin/...` gets labeled `credential_access` because `/admin` is checked first.

**I wrote CVE IDs in code comments from memory.** I never verified them, and at least one is wrong: Spring Boot Actuator exposure is not CVE-2022-22963 or CVE-2022-22965. A wrong CVE reference reads as authoritative, and that makes it worse than having none.

## What I would fix next

1. Normalize paths before matching: lowercase, URL-decode, then label.
2. Write tests for the labeler, using the known misses above as the first cases.
3. Widen the dedup hash to include method, query string and user agent.
4. Isolate failures per log line, so one malformed row cannot stall a whole batch.
5. Separate database roles for ingest, read-only dashboards and schema changes.
6. Restrict the SSH key used for the pull to a read-only forced command.

## What isn't built

Enrichment (ASN, GeoIP, reputation feeds), session or campaign grouping, payload decoding and IOC extraction, ATT&CK and CWE mapping of the categories, and STIX or MISP export. Until those exist, this is a dataset and a pipeline, not intelligence.

The code is at [github.com/epedev/honeypot-intel-platform](https://github.com/epedev/honeypot-intel-platform). The README tracks known defects, including the labeling problems above.
