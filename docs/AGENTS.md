# Available Agents and Skills for CRM Dashboard Project

## Built-in Agent Types

- **claude**: Catch-all agent for general tasks (default when no specific type matches)
- **claude-code-guide**: For questions about Claude Code features, hooks, slash commands, MCP servers, settings, IDE integrations, and keyboard shortcuts
- **explore**: Fast read-only search agent for locating code, files, symbols, or keywords across the codebase
- **general-purpose**: General research agent for complex questions and multi-step tasks
- **plan**: Software architect agent for designing implementation plans, identifying critical files, and considering architectural trade-offs
- **statusline-setup**: For configuring the Claude Code status line setting

## Project-Specific Skills

- **graphify**: any input (code, docs, papers, images) → knowledge graph → clustered communities → HTML + JSON + audit report. Provides persistent graph with god nodes, community detection, and BFS/DFS query tools. Trigger: `/graphify`
- **dataviz**: Use before creating ANY chart, graph, plot, dashboard, or data visualization. Produces accessible, consistent visualizations using brand-neutral placeholder palette you swap for your own. Teaches design-system-agnostic method with color formula, mark specs, and interaction rules.
- **artifact-design**: Design guidance and fundamentals for Artifacts. Must load before writing any artifact, including Markdown ones.
- **artifact-diagramming**: Diagramming know-how for Artifacts - when a picture earns its place, how to draw one that shows the real mechanism, and inline-SVG mechanics for legibility in both themes.
- **update-config**: Configure Claude Code harness via settings.json. Automated behaviors ("from now when X", "each time X") require hooks configured in settings.json.
- **code-review**: Review current diff/PR for correctness bugs, CLAUDE.md rules, and cleanups.
- **simplify**: Review changed code for reuse, simplification, efficiency, and altitude cleanups, then apply fixes.
- **fewer-permission-prompts**: Scan transcripts for common read-only tool calls, then add allowlist to project .claude/settings.json to reduce permission prompts.
- **loop**: Run a prompt or slash command on a recurring interval (e.g. `/loop 5m /foo`). Omit interval to let model self-pace.
- **claude-api**: Reference for Claude API / Anthropic SDK - model IDs, pricing, params, streaming, tool use, MCP, agents, caching, token counting, model migration.
- **workflow-authoring**: Reference for writing a Workflow tool script (script API and gotchas, resume, quality patterns, worked examples).
- **run**: Launch and drive the project app to see a change working.
- **plugin-authoring**: Make a mod: a change to Claude's own interface or behaviour (theme, panel, band, status line, toast, slash command, or hook on tool calls).
- **init**: Initialize a new CLAUDE.md file with codebase documentation
- **security-review**: Complete a security review of pending changes on the current branch

## How to Use Agents

- Invoke with: `Agent({ subagent_type: "agent-type", ... })`
- Fork yourself with: `Agent({ subagent_type: "fork", ... })`
- List available agents: `ListAgents()`
- Send messages to running agents: `SendMessage({ to: "<agent-name>", message: "..." })`

## Workflows

- Use `/workflows` to watch live progress of multi-agent orchestration
- Workflows run in background with task notifications
- Keep workflows under 10 agents (medium size guideline)
