# Skills for CRM Dashboard Project

## Available Skills (Built-in)

### graphify

- **Trigger**: `/graphify`
- **Purpose**: any input (code, docs, papers, images) → knowledge graph → clustered communities → HTML + JSON + audit report
- **Provides**: Persistent graph with god nodes, community detection, and BFS/DFS query tools
- **Use when**: User asks any question about codebase, project content, architecture, or file relationships — especially if graphify-out/ exists
- **Output**: Knowledge graph with communities, audit report, and query tools

### dataviz

- **Purpose**: Create ANY chart, graph, plot, dashboard, or data visualization in ANY output medium
- **Before writing first line of chart code**: Must read this skill
- **Produces**: Visualizations that read as one system — elegant, accessible, consistent in light and dark
- **Brand-neutral placeholder palette**: Swap for your own brand's palette by editing `references/palette.md`
- **Design-system-agnostic method**: Form heuristic, color formula with runnable validator, mark specs, and interaction rules
- **Triggers on**: "chart", "graph", "plot", "data viz", "visualization", "dashboard", "analytics", "visualize data", "categorical colors", "sequential / diverging palette", "stat tile", "sparkline", "heatmap", "legend", "axis", "tooltip", "chart colors", "color by series"

### artifact-design

- **Purpose**: Design guidance and fundamentals for Artifacts
- **Must load**: Before writing any artifact, including a skill-instructed Markdown one
- **Note**: Markdown is never a shortcut past the design pass

### artifact-diagramming

- **Purpose**: Diagramming know-how for Artifacts
- **When picture earns its place**: How to draw one that shows the real mechanism
- **Inline-SVG mechanics**: Keep legible in both light and dark themes

### update-config

- **Purpose**: Configure Claude Code harness via settings.json
- **Automated behaviors**: ("from now when X", "each time X", "before/after X") require hooks configured in settings.json
- **Permissions**: ("allow X", "add permission", "move permission to")
- **Env vars**: ("set X=Y")
- **Hook troubleshooting**: Any changes to settings.json/settings.local.json files
- **Examples**: "allow npm commands", "add bq permission to global settings", "move permission to user settings", "set DEBUG=true", "when claude stops show X"

### code-review

- **Purpose**: Review current diff/PR for correctness bugs
- **Effort levels**: low (few high-confidence findings) to max (every finding)
- **Options**: `--comment` to post findings as inline PR comments, `--fix` to apply them to working tree
- **Max findings**: `--max-findings <n>` to report up to n findings, or `--max-findings all` for every finding

### simplify

- **Purpose**: Review changed code for reuse, simplification, efficiency, and altitude cleanups
- **Quality only**: Does not hunt for bugs; use `/code-review` for that

### fewer-permission-prompts

- **Purpose**: Scan transcripts for common read-only Bash and MCP tool calls, then add allowlist to project `.claude/settings.json`
- **Goal**: Reduce permission prompts during tool execution

### loop

- **Purpose**: Run a prompt or slash command on a recurring interval (e.g. `/loop 5m /foo`)
- **Self-pacing**: Omit interval to let the model self-pace
- **Use cases**: "check the deploy every 5 minutes", "keep running /babysit-prs"
- **Note**: Do NOT invoke for one-off tasks

### claude-api

- **Purpose**: Reference for Claude API / Anthropic SDK
- **Content**: Model IDs, pricing, params, streaming, tool use, MCP, agents, caching, token counting, model migration

### workflow-authoring

- **Purpose**: Reference for writing a Workflow tool script
- **Script API**: script, agent(), parallel(), pipeline(), phase()
- **Gotchas**: Script must begin with `export const meta = { name, description, phases }` (pure literal)
- **Ultracode**: Enabled when user includes "ultracode" keyword or it's on for the session
- **Quality patterns**: Workflow resumes from cache positionally
- **Worksize guideline**: Medium — keep workflows under 10 agents
- **Resume**: Use `resumeFromRunId` to resume from a prior workflow run

### run

- **Purpose**: Launch and drive the project app to see a change working
- **First look**: For a project skill that already covers launching the app
- **Fallback**: Built-in patterns per project type (CLI, server, TUI, Electron, browser-driven, library)

### plugin-authoring

- **Purpose**: Make a mod: a change to Claude's own interface or behaviour
- **Examples**: theme, panel/pane, band, status line, toast, slash command, hook on tool calls

### init

- **Purpose**: Initialize a new CLAUDE.md file with codebase documentation

### security-review

- **Purpose**: Complete a security review of the pending changes on the current branch

## Project-Specific Skills Integration

### graphify Skill Usage

When the user types `/graphify`, invoke the Skill tool with `skill: "graphify"` before doing anything else. This skill processes any input through a knowledge graph transformation and produces an HTML + JSON + audit report output.

### dataviz Skill Usage

Use this skill whenever you are about to create ANY chart, graph, plot, dashboard, or data visualization. It ensures:

- Accessible visualizations that read as one system
- Consistent light and dark mode presentation
- Brand palette swap capability (swap `references/palette.md` values)
- Design-system-agnostic color formulas and mark specs

## Skill Loading Order

1. Load `artifact-design` skill first (if creating an artifact)
2. Load `dataviz` skill (if creating charts/visualizations)
3. Load `code-review` skill (if reviewing code)
4. Load `update-config` skill (if configuring settings)
5. Other skills as needed for the specific task
