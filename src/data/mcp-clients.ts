/**
 * Install steps for the six AI clients on the reference's MCP pages. ClipForge
 * has no MCP server: every host below is a placeholder on a reserved ".example"
 * domain, and the "Add" buttons only show a notice.
 */
export const MCP_HOST = "https://mcp.clipforge.example/mcp";

export type McpClient = {
  id: string;
  label: string;
  mark: string;
  steps: string[];
  action?: string;
  /** Something to copy: a terminal command or a JSON config. */
  snippet?: { label: string; text: string };
};

const json = (file: string) =>
  JSON.stringify({ [file === ".vscode/mcp.json" ? "servers" : "mcpServers"]: { clipforge: { ...(file === ".vscode/mcp.json" ? { type: "http" } : {}), url: MCP_HOST } } }, null, 2);

export const MCP_CLIENTS: McpClient[] = [
  { id: "claude", label: "Claude", mark: "C", steps: ["Open Customize in your client and select “Connectors”", "Find ClipForge and click “Add”", "Sign in with your ClipForge account in the OAuth window"], action: "Add to Claude in 1 click" },
  { id: "claude-code", label: "Claude Code", mark: "C", steps: ["Open a terminal in your project", "Run the command below to add the ClipForge server", "Sign in with your ClipForge account when prompted"], action: "Add to Claude Code", snippet: { label: "Terminal", text: `claude mcp add --transport http clipforge ${MCP_HOST}` } },
  { id: "chatgpt-desktop", label: "ChatGPT Desktop App", mark: "G", steps: ["Open the ChatGPT desktop app and select “Plugins” in the sidebar", "Search for ClipForge, then click the + icon", "Click “Connect” and sign in with your ClipForge account"], action: "Open in ChatGPT app" },
  { id: "chatgpt-browser", label: "ChatGPT Browser", mark: "G", steps: ["Open ChatGPT and select “Plugins” in the sidebar", "Search for ClipForge, then click the + icon", "Click “Connect” and sign in with your ClipForge account"], action: "Add to ChatGPT in 1 click" },
  { id: "cursor", label: "Cursor", mark: "▲", steps: ["In Cursor, open Customize in the left panel", "Search for ClipForge and click Add, or paste the config below into .cursor/mcp.json", "Sign in with your ClipForge account"], action: "Add to Cursor in 1 click", snippet: { label: ".cursor/mcp.json", text: json(".cursor/mcp.json") } },
  { id: "vscode", label: "VS Code", mark: "‹›", steps: ["Open Extensions ⇧⌘X → search @mcp clipforge, or paste the config below into .vscode/mcp.json", "Pick the clipforge entry", "Install → OAuth sign-in"], snippet: { label: ".vscode/mcp.json", text: json(".vscode/mcp.json") } },
];
