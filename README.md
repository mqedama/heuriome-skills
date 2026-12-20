# Heuriome Skills

**Take the question behind a decision into your own conversation.**

I’m Mohammed Qedama. These skills grew out of writing about my work and the choices I faced. Each one includes a practical task, a counterexample, a source and a decision record. You can read one with a teammate or give it to an agent.

## Connect an agent

Use [Heuriome on the official MCP Registry](https://registry.modelcontextprotocol.io/?q=com.qedama%2Fheuriome) or add `https://qedama.com/mcp` as a Streamable HTTP server. The public service offers read-only guidance in English and Arabic. It needs no key. Keep personal details, client names and private code out of requests.

```sh
# Claude Code
claude mcp add --transport http heuriome https://qedama.com/mcp

# Gemini CLI (MCP server, or install this repo as a bundled Gemini CLI Extension)
gemini mcp add --transport http heuriome https://qedama.com/mcp
# gemini extensions link .   (local preview of gemini-extension.json)

# OpenAI Codex CLI
codex mcp add heuriome --url https://qedama.com/mcp

# OpenCode
opencode mcp add heuriome --url https://qedama.com/mcp
```

For **Cursor**, **VS Code**, **Gemini Interactions API** and **Google ADK**, see [INTEGRATIONS.md](INTEGRATIONS.md).

With Node.js 22 or later, run `node mcp-check.mjs` to discover the service and verify the read-only tools. Add `--example` to read a public invoice follow-up skill, fetch its source and check its revision. Both commands contact qedama.com. The offline tests and benchmarks remain independent.

- Use `discover_skill` with a short anonymized goal. Ask for clarification when several skills fit.
- Use `read_skill` for the procedure and its limits, then `read_source` to check the original account.
- Save the revision and use `check_update` before reusing an older copy.

[Client setup](https://qedama.com/en/agents/) · [Arabic guide](https://qedama.com/agents/) · [Privacy](https://qedama.com/en/privacy-policy/)

| Situation | English | Arabic | Boundary |
|---|---|---|---|
| A payment appears to have failed | [Draft a follow-up](skills/en/qedama-invoice-followup/SKILL.md) | [Arabic](skills/ar/qedama-invoice-followup/SKILL.md) | A possible debit stops a retry suggestion |
| A request feels slow | [Trace latency](skills/en/qedama-trace-latency/SKILL.md) | [Arabic](skills/ar/qedama-trace-latency/SKILL.md) | Measure before moving work out of the request |
| Styling overwhelms a review | [Review a diff](skills/en/qedama-review-diff/SKILL.md) | [Arabic](skills/ar/qedama-review-diff/SKILL.md) | Preserve changes in behavior for review |
| An interview answer sounds generic | [Tell a STAR story](skills/en/qedama-star-story/SKILL.md) | [Arabic](skills/ar/qedama-star-story/SKILL.md) | Keep credit and outcomes accurate |
| A sensitive API call timed out | [Verify before retrying](skills/en/qedama-safe-retry/SKILL.md) | [Arabic](skills/ar/qedama-safe-retry/SKILL.md) | Reconcile first; never reuse a key for different inputs |
| A live schema needs a column split | [Expand before you drop](skills/en/qedama-expand-contract/SKILL.md) | [Arabic](skills/ar/qedama-expand-contract/SKILL.md) | Verify all writers and retire every legacy reader first |
| A cloud region outage plan is untested | [Drill the recovery plan](skills/en/qedama-recovery-drill/SKILL.md) | [Arabic](skills/ar/qedama-recovery-drill/SKILL.md) | Define RTO/RPO and pass an isolated drill before sign-off |

## Find one locally

With Node.js 22 or newer, no installation is needed.

```sh
node find.mjs en "review a code diff"
```

Open the returned path and read the examples in references/cases.md. Try asking your assistant to use the skill with a fictional diff that contains both whitespace changes and a changed comparison operator. Check that the operator change gets a human review.

A match is a suggestion. For clarify, choose a goal first. For no_match, browse the table or rephrase. The matcher uses local phrases and can miss paraphrases. The catalog contains SHA-256 digests for checking file integrity. Source links identify the intended site pages on qedama.com.

## Try the optional decision engine

With the companion heuriome directory beside this one and its dependencies installed, run this hypothetical case.

```sh
node ../heuriome/cli.mjs skills/en/qedama-invoice-followup/references/heuriome.json '{"noPossibleDebit":false}'
```

Expect stop. This example supplies no original source bytes, so sourceChecked is false. The skill only drafts guidance. It cannot send a message, issue an invoice or authorize a charge.

[Collection releases](https://github.com/mqedama/heuriome-skills/releases) · [Skill versions and source digests](catalog.json) · First Ed25519-signed community pack ([Omar Qedama](community/omar-qedama/README.md)) · Record formats 0.1.0 & 0.2.0

[Platform guide](INTEGRATIONS.md) · [Benchmark](BENCHMARK.md) · [Changes](CHANGELOG.md) · [Contribute](CONTRIBUTING.md) · [Licensing and attribution](LICENSING.md)

### Topic search

Use `node find.mjs en --search "DR drill"` or `node find.mjs ar --search "مفتاح منع التكرار"`. The optional search mode returns candidates, not a decision. Confirm the goal first. A related item points to adjacent material only. The default CLI continues to match a stated goal. The [benchmark](BENCHMARK.md) separates regression checks from historical results.
