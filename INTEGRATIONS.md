# Bring one skill into your workspace

Pick one language under skills/en or skills/ar. Copy the complete skill directory including references. Both languages use the same ID. Install one language per ID in a workspace to avoid collisions.

| Client | Workspace setup |
|---|---|
| [Claude Code](https://code.claude.com/docs/en/skills) | Copy the directory to `.claude/skills/<id>/` |
| [Codex](https://developers.openai.com/codex/skills/) | Copy it to `.agents/skills/<id>/` |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | Copy it to `.gemini/skills/<id>/` |
| [OpenCode](https://opencode.ai/docs/skills/) | Copy it to `.opencode/skills/<id>/` |
| [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | If your workspace offers skill uploads, use its Skills menu and follow the current format requirements for a single skill. |

For example, from the collection root, copy skills/en/qedama-review-diff into your project's .claude/skills directory. Check that .claude/skills/qedama-review-diff/SKILL.md exists. Review existing files before replacing a version. Restart or refresh the client as needed and check its skill list.

For chat interfaces including Gemini, paste the reviewed instructions and any relevant examples if native installation is unavailable. Use a fresh conversation and a fictional case. Keep customer data, private code and secrets out of the prompt.

> Use qedama-star-story. My team improved a slow request. Ask what I personally did before drafting my interview answer. Do not invent metrics.

Check that the assistant asks for your contribution and evidence of the outcome. Compare against references/cases.md. Mention the ID, version and language in any report. Remove the copied directory or disable the upload to revert.

These are setup instructions based on the linked vendor guides. The local benchmark tests the matcher. It does not run these clients or measure how a model follows a skill. For deterministic checks, call the companion engine explicitly.

## Remote access

Choose a single command in a workspace where you want to add the service.

```sh
claude mcp add --transport http heuriome https://qedama.com/mcp
gemini mcp add --transport http heuriome https://qedama.com/mcp
codex mcp add heuriome --url https://qedama.com/mcp
opencode mcp add heuriome --url https://qedama.com/mcp
```

Check the server list and run the read-only example in the README. In our isolated tests Claude Code and OpenCode used server/discover. Gemini CLI and Codex used legacy initialization. OpenCode connected through the v2 runtime API, but the saved configuration did not appear in the isolated CLI list. We did not test hosted chat apps.

If a payment may already have gone through, ask the agent to explain what evidence would change its advice. The service cannot inspect transactions, charge a customer or send a message.
