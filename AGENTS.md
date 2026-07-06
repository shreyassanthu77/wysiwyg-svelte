## Package management

ALWAYS use `pnpm` for package management.

```bash
pnpm add <package>
pnpm dlx <executable> # e.g. pnpm dlx drizzle-kit
pnpm <task> # e.g. pnpm check, pnpm format etc.
```

DO NOT use `npm` or `yarn` ever!

## Development and Writing code

- NEVER use tsc directly. Instead, use `pnpm check` to check for errors.
- NEVER run `pnpm build` to check for build errors. It messes up the running dev server and cache.
- NEVER use `as any` or `@ts-ignore` unless absolutely necessary (which it is not 99.999% of the time). If you do use them, make sure to document why you need to use them in a single crisp line.

## Available Svelte MCP Tools:

> [!NOTE] if you don't have access to these tools, please ask the user to setup the svelte mcp server. DO NOT write any svelte code if you don't have access to the tools.

### 1. list-sections

Use this FIRST to discover all available documentation sections. Returns a structured list with titles, use_cases, and paths.
When asked about Svelte or SvelteKit topics, ALWAYS use this tool at the start of the chat to find relevant sections.

### 2. get-documentation

Retrieves full documentation content for specific sections. Accepts single or multiple sections.
After calling the list-sections tool, you MUST analyze the returned documentation sections (especially the use_cases field) and then use the get-documentation tool to fetch ALL documentation sections that are relevant for the user's task.

### 3. svelte-autofixer

Analyzes Svelte code and returns issues and suggestions.
You MUST use this tool whenever writing Svelte code before sending it to the user. Keep calling it until no issues or suggestions are returned.

### 4. playground-link

Generates a Svelte Playground link with the provided code.
After completing the code, ask the user if they want a playground link. Only call this tool after user confirmation and NEVER if code was written to files in their project.
