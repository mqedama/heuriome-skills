# Heuriome Skills

**Take the question behind a decision into your own conversation.**

I’m Mohammed Qedama. These skills grew out of writing about my work and the choices I faced. Each one includes a practical task, a counterexample, a source and a decision record. You can read one with a teammate or give it to an agent.

| Situation | English | Arabic | Boundary |
|---|---|---|---|
| A payment appears to have failed | [Draft a follow-up](skills/en/qedama-invoice-followup/SKILL.md) | [Arabic](skills/ar/qedama-invoice-followup/SKILL.md) | A possible debit stops a retry suggestion |
| A request feels slow | [Trace latency](skills/en/qedama-trace-latency/SKILL.md) | [Arabic](skills/ar/qedama-trace-latency/SKILL.md) | Measure before moving work out of the request |
| Styling overwhelms a review | [Review a diff](skills/en/qedama-review-diff/SKILL.md) | [Arabic](skills/ar/qedama-review-diff/SKILL.md) | Preserve changes in behavior for review |
| An interview answer sounds generic | [Tell a STAR story](skills/en/qedama-star-story/SKILL.md) | [Arabic](skills/ar/qedama-star-story/SKILL.md) | Keep credit and outcomes accurate |

## Find one locally

With Node.js 22 or newer, no installation is needed.

```sh
node find.mjs en "review a code diff"
```

Open the returned path and read the examples in references/cases.md. Try asking your assistant to use the skill with a fictional diff that contains both whitespace changes and a changed comparison operator. Check that the operator change gets a human review.

A match is a suggestion. For clarify, choose a goal first. For no_match, browse the table or rephrase. The matcher uses local phrases and can miss paraphrases. The catalog contains SHA-256 digests for checking file integrity. Source links identify the intended site pages and may be unavailable during preview.

## Try the optional decision engine

With the companion heuriome directory beside this one and its dependencies installed, run this hypothetical case.

```sh
node ../heuriome/cli.mjs skills/en/qedama-invoice-followup/references/heuriome.json '{"noPossibleDebit":false}'
```

Expect stop. This example supplies no original source bytes, so sourceChecked is false. The skill only drafts guidance. It cannot send a message, issue an invoice or authorize a charge.

Collection 0.1.0 preview · Four skills at 0.2.3 · Draft record format 0.1.0

[Platform guide](INTEGRATIONS.md) · [Benchmark](BENCHMARK.md) · [Changes](CHANGELOG.md) · [Contribute](CONTRIBUTING.md) · [Licensing and attribution](LICENSING.md)
