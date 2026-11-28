# Cloudflare MCP discovery

## Discovery result

The current tool catalog was searched for `cloudflare`, `wrangler`, `r2`, `kv`, and `pages`. It returned **zero Cloudflare MCP tools**; `pages` matched only unrelated REA/Vercel tooling. No Cloudflare MCP has been connected or used in this session, and no Cloudflare credentials have been supplied.

The current deployment runbook therefore uses the official Wrangler CLI rather than MCP.

## Official Cloudflare MCP servers

Source checked: `https://raw.githubusercontent.com/cloudflare/mcp-server-cloudflare/main/README.md`.

All current servers expose a stateless Streamable HTTP handler at `/mcp`. The retired `/sse` endpoint returns `410 Gone` and points clients to `/mcp`.

| Server | Purpose | URL |
| --- | --- | --- |
| Cloudflare API MCP Server (recommended) | Broad access across Cloudflare APIs through code execution | `https://mcp.cloudflare.com/mcp` |
| Documentation server | Up-to-date Cloudflare reference information | `https://docs.mcp.cloudflare.com/mcp` |
| Container server | Sandbox development environments | `https://containers.mcp.cloudflare.com/mcp` |
| Browser Run server | Fetch pages, convert to markdown, take screenshots | `https://browser.mcp.cloudflare.com/mcp` |
| Digital Experience Monitoring server | Application experience insights | `https://dex.mcp.cloudflare.com/mcp` |
| Cloudflare One CASB server | SaaS security misconfiguration checks | `https://casb.mcp.cloudflare.com/mcp` |
| Cloudflare Blog server | Search and read Cloudflare Blog posts | `https://blog.mcp.cloudflare.com/mcp` |
| Demo Day server | Minimal demonstration server | `https://demo-day.mcp.cloudflare.com/mcp` |

Deprecated domain-specific servers include AI Gateway, Audit Logs, AutoRAG, DNS Analytics, GraphQL, Logpush, Observability, Radar, Workers Bindings, and Workers Builds. Cloudflare recommends migrating those workflows to `https://mcp.cloudflare.com/mcp`.

## Which one to use for this project

For V2 ARCADE Cloudflare hosting:

1. **Cloudflare API MCP Server** — best long-term choice if the goal is to inspect Projects, Deployments, DNS, custom domains, cache settings, and R2 buckets from an agent. It uses Code Mode to expose broad API coverage with a small tool surface.
2. **Documentation server** — useful for checking current Pages, `_headers`, `_redirects`, rollbacks, and R2 behavior without relying on cached knowledge.
3. **Browser Run server** — useful after deployment for fetching the live `pages.dev` URL as markdown or taking screenshots, but note that `pages.dev` Browser Integrity Check can return HTTP 1010 `error 1010` to default library User-Agents.
4. **Container server** — not needed; this app is static.
5. **CASB / DEX / Blog / Demo** — not relevant to this deployment.

## Generic connection example

For an MCP client that supports remote HTTP servers:

```json
{
  "mcpServers": {
    "cloudflare-api": {
      "type": "http",
      "url": "https://mcp.cloudflare.com/mcp"
    },
    "cloudflare-docs": {
      "type": "http",
      "url": "https://docs.mcp.cloudflare.com/mcp"
    }
  }
}
```

Cloudflare recommends OAuth for interactive use: connecting to the URL redirects to Cloudflare to authorize and select permissions. For CI or automation, an API token can be configured instead, but the token must be stored in the client’s secret store, never in this repository, the deploy package, or documentation.

## Safety notes

- The Cloudflare API MCP can make real account changes. Use read-only scopes where possible and confirm write actions.
- Do not request, print, or paste API tokens, account IDs, or secrets into chat or docs.
- Keep the static package credential-free. Wrangler reads credentials from its own login cache or environment variables at deploy time.
- A connected MCP would not remove the need for the local package verifier; it would complement it by checking deployed state.

## What remains unconfirmed

- No Cloudflare account ID or project name is known.
- No Pages project has been created or inspected through MCP or CLI.
- No custom domain has been selected.
- No live URL exists to browser-test yet.

Once those details are supplied, the API MCP (if connected) can verify deployment state while Wrangler performs the Direct Upload.
