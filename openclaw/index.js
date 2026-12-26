// The hosted MCP server is declared statically in openclaw.plugin.json.
// OpenClaw requires a native code-plugin package to declare an entrypoint, so this entry registers nothing.
export default {
  id: "gridrocket",
  name: "GridRocket",
  description: "Manage provisioned cloud AI agent servers across Hermes, Paperclip, PasClaw, OpenClaw, and OpenCode through GridRocket's hosted OAuth MCP server.",
  register() {},
};
