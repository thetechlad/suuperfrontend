import type { FocusScene } from "./Focus";

// Product loops for suuper.cc. Every scene is a real screenshot from the demo workspace
// (light theme, sample data). Focus rectangles are in source pixels (1054 × 634).
// Personal data: the audit log has the account handle blanked; screens that show phone
// numbers (Today list, app dashboard, Ask AI) are not used.

export const loops: Record<string, FocusScene[]> = {
  // Homepage: from a customer question to a request the team confirms.
  "loop-home": [
    { file: "widget-chat", path: "/bots/widgets", label: "A customer asks", focus: [700, 190, 320, 320] },
    { file: "answer-test", path: "/knowledge/documents", label: "The answer comes from your information", focus: [282, 118, 754, 260] },
    { file: "inbox-list", path: "/bots/conversations", label: "Your team sees the conversation", focus: [276, 160, 520, 300] },
    { file: "booking-done", path: "/apps", label: "The customer gets a request reference", focus: [280, 190, 490, 340] },
    { file: "status-board", path: "/apps", label: "The request waits for your confirmation", focus: [280, 248, 300, 386] },
  ],
  "loop-assistant": [
    { file: "bot-basics", path: "/bots", label: "Name and instructions", focus: [200, 205, 640, 300] },
    { file: "bot-model", path: "/bots", label: "Model and business information", focus: [250, 250, 640, 220] },
    { file: "bot-actions", path: "/bots", label: "Optional actions, with a warning", focus: [210, 210, 640, 210] },
    { file: "bot-review", path: "/bots", label: "Review before creating", focus: [210, 210, 640, 300] },
    { file: "widget-appearance", path: "/bots/widgets", label: "Website chat in your colours", focus: [580, 60, 440, 400] },
    { file: "widget-branded", path: "/bots/widgets", label: "Preview before it goes live", focus: [700, 200, 320, 320] },
  ],
  "loop-knowledge": [
    { file: "kb-new", path: "/knowledge", label: "Create a knowledge base", focus: [270, 145, 515, 340] },
    { file: "kb-faq", path: "/knowledge", label: "Add FAQs, files, text or pages", focus: [270, 40, 515, 560] },
    { file: "kb-processing", path: "/knowledge", label: "Processing", focus: [280, 170, 750, 225] },
    { file: "kb-ready", path: "/knowledge", label: "Ready", focus: [280, 170, 750, 270] },
    { file: "answer-test", path: "/knowledge/documents", label: "Test which passages match", focus: [282, 118, 754, 260] },
  ],
  "loop-apps": [
    { file: "apps-discover", path: "/apps", label: "Pick a ready-made app", focus: [280, 230, 750, 330] },
    { file: "app-setup", path: "/apps", label: "Answer a few questions", focus: [160, 40, 480, 450] },
    { file: "app-yours", path: "/apps", label: "Name, colour and icon", focus: [160, 140, 470, 400] },
    { file: "app-ready", path: "/apps", label: "Ready, with sample data", focus: [160, 130, 480, 360] },
    { file: "app-calendar", path: "/apps", label: "Work from the calendar", focus: [270, 150, 765, 480] },
    { file: "booking-form", path: "/apps", label: "Customers request a time", focus: [300, 0, 450, 560] },
    { file: "status-board", path: "/apps", label: "Requests wait for confirmation", focus: [280, 248, 300, 386] },
  ],
  "loop-agents": [
    { file: "agent-form", path: "/agents", label: "Instructions and model", focus: [195, 40, 665, 445] },
    { file: "agent-tools", path: "/agents", label: "Choose the tools it may use", focus: [200, 45, 645, 470] },
    { file: "agent-runs", path: "/agents/runs", label: "Succeeded and failed runs", focus: [330, 200, 710, 180] },
    { file: "agent-trace", path: "/agents/runs", label: "Request, answer and steps", focus: [475, 10, 575, 570] },
    { file: "agent-toolcall", path: "/agents/runs", label: "Each tool call's input and output", focus: [480, 90, 574, 544] },
  ],
  "loop-workflows": [
    { file: "wf-templates", path: "/workflows", label: "Start from a template", focus: [190, 50, 675, 520] },
    { file: "wf-trigger", path: "/workflows", label: "Trigger: data sent to a webhook", focus: [600, 10, 450, 510] },
    { file: "wf-ai", path: "/workflows", label: "Ask AI to summarise", focus: [605, 5, 445, 575] },
    { file: "wf-slack", path: "/workflows", label: "Act in a connected app", focus: [605, 5, 445, 600] },
    { file: "wf-menu", path: "/workflows", label: "Conditions, AI, actions, HTTP", focus: [290, 135, 360, 400] },
  ],
  "loop-integrations": [
    { file: "int-list", path: "/integrations", label: "Each card lists its actions", focus: [280, 160, 750, 380] },
    { file: "int-support", path: "/integrations", label: "Support and e-commerce tools", focus: [280, 130, 750, 450] },
    { file: "int-slack", path: "/integrations", label: "Connect with your credentials", focus: [270, 110, 515, 415] },
    { file: "mcp-add", path: "/mcp", label: "Add an MCP server by URL", focus: [270, 30, 515, 570] },
    { file: "mcp-test", path: "/mcp/tools", label: "Test a tool, including errors", focus: [590, 135, 420, 455] },
    { file: "wh-events", path: "/webhooks", label: "Choose webhook events", focus: [235, 25, 580, 560] },
    { file: "wh-failed", path: "/webhooks", label: "See a failed delivery and resend", focus: [475, 10, 575, 390] },
  ],
  "loop-security": [
    { file: "roles", path: "/settings/roles", label: "Built-in roles", focus: [340, 190, 695, 370] },
    { file: "role-perms", path: "/settings/roles", label: "Choose permissions", focus: [195, 30, 665, 570] },
    { file: "audit-log", path: "/audit-log", label: "Recorded workspace activity", focus: [275, 200, 760, 410] },
  ],
};
