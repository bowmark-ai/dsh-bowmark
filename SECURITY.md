# Security policy

## Reporting a vulnerability

Report security issues privately through GitHub Security Advisories on this repository
(`Security` > `Report a vulnerability`), or email security@bowmark.ai. Do not open a public
issue that includes an API key.

## Scope

`dsh-bowmark` connects the official `@deepseek-ai/dsh-mcp-client` to Bowmark's hosted MCP
server so the agent can call that server's tools.

- The plugin reads one credential reference, `BOWMARK_API_KEY` by default, through
  `ctx.credentials.resolve`.
- The resolved key is sent only to the configured endpoint (default `https://api.bowmark.ai/mcp`),
  as `Authorization: Bearer`. It is never put in the URL.
- The key is not written into `cordis.patch.yml` or into this plugin's own log lines.
- Tool arguments are sent to Bowmark. This plugin adds no other outbound destination.
- The plugin spawns no process and opens no local listener.
- An empty credential leaves the plugin running and registers no Bowmark tools.
