# GridRocket Power

Official remote MCP server for GridRocket. Browse 45 cloud AI agent server plans across regions (Hermes, Paperclip, PasClaw, OpenClaw, OpenCode), inspect server status and health checks, launch, reboot, or destroy machines, and proxy authenticated HTTP requests to deployed agents.

## Authentication

Uses native Streamable HTTP (`https://gridrocket.dev/mcp`) with OAuth 2.1 (RFC 9728 + RFC 8414 + DCR + PKCE `S256`). Sign in when Kiro prompts for OAuth authorization.

## Tools

- `list_plans` (Read-only): Browse 45 cloud server plans including agent runtime, OS, vCPU/RAM, region, and pricing.
- `list_my_servers` (Read-only): List your provisioned cloud AI agent servers, status, and health summaries.

## Safety & Support

- Always prefer read-only inspection tools before proposing writes or credit-consuming operations.
- Privacy Policy: https://gridrocket.dev/privacy
- Terms of Service: https://gridrocket.dev/terms
- Support: `mcp@peacekeeper.com`
