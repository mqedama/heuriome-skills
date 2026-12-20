# Community Contributor Pack: Omar Qedama (عمر قدامة)

This directory is the **first external contributor pack** published under the Heuriome open-source format (`spec 0.2.0`), authored by **Omar Qedama (عمر قدامة)** — software engineer, DevOps practitioner, and longtime programming companion of Mohammed Qedama.

> **Authorship & Separation:** These three records capture **Omar Qedama's** first-hand engineering judgments and scars. They are intentionally kept under `community/omar-qedama/` and attributed to him, separate from Mohammed Qedama's seven personal skills under `skills/`.

## Included Records (`spec 0.2.0`, Ed25519-signed)

| Record ID | Topic | Pivot Question | Signed Record | Source Account |
|---|---|---|---|---|
| `db-migration-read-only-window` | Live production DB migration | Can the business tolerate a 5–15 min read-only window instead of Dual Writes? | [JSON](records/db-migration-read-only-window.ar.json) | [Arabic text](sources/db-migration-read-only-window.ar.txt) |
| `arch-microservices-boundary-check` | Monolith to Microservices | Is the real bottleneck organizational or internal module coupling? | [JSON](records/arch-microservices-boundary-check.ar.json) | [Arabic text](sources/arch-microservices-boundary-check.ar.txt) |
| `legacy-rewrite-parity-gate` | Big Bang Rewrite vs Strangler Fig | Do you have behavioral parity tests covering real production edge cases? | [JSON](records/legacy-rewrite-parity-gate.ar.json) | [Arabic text](sources/legacy-rewrite-parity-gate.ar.txt) |

## Cryptographic Verification & Offline MCP Usage

Every record is signed with Ed25519 (`keyId: omar-qedama-2026-ed25519`) and verifiable against [omar-qedama.pub.pem](omar-qedama.pub.pem) with zero network access using `heuriome` (`v0.3.1+`):

```sh
# Verify signature and source digest
node ../heuriome/cli.mjs verify-sig \
  community/omar-qedama/records/db-migration-read-only-window.ar.json \
  --pubkey community/omar-qedama/omar-qedama.pub.pem

# Serve Omar's signed records locally over offline MCP stdio
node ../heuriome/cli.mjs serve-stdio \
  --dir community/omar-qedama/records \
  --pubkey community/omar-qedama/omar-qedama.pub.pem
```
