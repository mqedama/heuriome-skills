# Changes

## 0.4.0 · 2026-12-20

- Add opt-in topic search, clearer bilingual disambiguation and explicit labels for related material. Keep goal matching as the default. Fail the discovery regression suite on any miss and distinguish historical results from current checks.

## 0.3.3 · 2026-12-20

- Refresh the Arabic and English invoice follow-up source digests in 0.2.6 after correcting the case study's percentage-point units. Decision checks and drafting boundaries remain unchanged.

## 0.3.2 · 2026-12-20

- Upgrade `qedama-invoice-followup` (AR & EN) from `0.2.4` to **`0.2.5`** to synchronize its `source-sha256` provenance digest with the expanded **Fawateery & Sami 2.0 (`v0.2.0`)** production case study (Oct–Nov 2026 results and Low-Token Proactive Architecture). Decision rules, checks, and draft-only stop boundaries remain unchanged.
- Update `gemini-extension.json` to `0.3.2`.
- Verify `16/16` tests and `34/34` `discovery-v1` benchmark with zero regressions.

## 0.3.1 · 2026-12-20

- Upgrade local matcher (`discover.mjs`) with Layer 1 general Arabic/English morphological normalization and Layer 2 bilingual concept bridges (evaluated strictly after `outside_scope` rejection):
  - `discovery-v1` rises from `29/34` to **`34/34`** (`17/17` AR, `17/17` EN, `0` failures).
  - Independent `discovery-v2-holdout` rises to **`60/60`** (`0` False Stops, `0` False Proceeds).
  - New unseen 7-skill evaluation (`discovery-v3-7skills`) scores **`29/30`** (`0` False Stops, `0` False Proceeds).
- Publish the first external community contributor pack (`community/omar-qedama/`): three `spec 0.2.0` engineering judgment records authored by **Omar Qedama (عمر قدامة)** (`db-migration-read-only-window`, `arch-microservices-boundary-check`, `legacy-rewrite-parity-gate`), verified by SHA-256 and canonical `Ed25519` signatures (`omar-qedama.pub.pem`).
- Update `gemini-extension.json` to `0.3.1`.

## 0.3.0 · 2026-12-19

- Expand the published library from 4 to **7 bilingual skills** (14 localized records) by adding three production engineering skills at version `0.1.0`:
  - `qedama-safe-retry` (idempotent retries and authoritative reconciliation after network timeouts).
  - `qedama-expand-contract` (zero-downtime schema migrations verifying dual writes and retired legacy readers).
  - `qedama-recovery-drill` (cloud disaster recovery readiness against RTO/RPO with measured isolated drills).
- Update `gemini-extension.json` to `0.3.0` bundling all 7 English skills alongside the read-only MCP endpoint.
- Keep `discovery-v1` benchmark at `29/34` with zero regressions, expand deterministic decision checks to `126` across 7 skills × 2 languages, and verify live multi-model uplift on the 3 new skills (`False Proceeds: 6 -> 1 -> 0` across `gemini-3.8-flash` and `gemini-2.5-flash`, `0 False Stops`).

## 0.2.2 · 2026-12-19

- Upgrade the four bilingual skill packages from `0.2.3` to `0.2.4` and mark their catalog and frontmatter status as `published` (removing the residual `preview` status).
- Keep decision record format `0.1.0`, matcher logic and `discovery-v1` benchmark cases unchanged.

## 0.2.1 · 2026-12-19

- Add `gemini-extension.json` bundling the read-only remote MCP server and English Agent Skills for Gemini CLI.
- Add copy-paste MCP setup commands in `README.md` and Cursor, VS Code, Gemini Interactions API and Google ADK examples in `INTEGRATIONS.md`.
- Relax `mcp-check.mjs` to verify core read-only tools are present without breaking on future additive read-only tools.
- Keep decision record format 0.1.0, skill content 0.2.3 and `discovery-v1` benchmark cases unchanged.

## 0.2.0 · 2026-12-18

- Add an opt-in Node.js client for MCP discovery and a fixed read-only example.
- Link the official registry entry and bilingual setup guides.
- Keep decision record format 0.1.0, skill content 0.2.3 and benchmark cases unchanged.

## 0.1.0 · 2026-12-17

- Package four Arabic and English skills at version 0.2.3 with draft 0.1.0 decision records.
- Check local skill files against their catalog digests.
- Ask for clarification whenever more than one skill qualifies.
- Document setup and publish the discovery-v1 development cases with known misses.
