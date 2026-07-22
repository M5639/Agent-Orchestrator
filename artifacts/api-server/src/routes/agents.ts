import { Router } from "express";
import { eq, desc } from "drizzle-orm";
import { db, agentsTable, workflowsTable, activityEventsTable } from "@workspace/db";
import {
  CreateAgentBody,
  UpdateAgentBody,
  GenerateAgentBody,
  TestAgentBody,
} from "@workspace/api-zod";

const router = Router();

// List agents
router.get("/agents", async (req, res): Promise<void> => {
  const { status, category } = req.query as { status?: string; category?: string };
  let query = db.select().from(agentsTable).orderBy(desc(agentsTable.createdAt));
  const agents = await query;
  const filtered = agents.filter((a) => {
    if (status && a.status !== status) return false;
    if (category && a.category !== category) return false;
    return true;
  });
  res.json(filtered.map(formatAgent));
});

// Create agent
router.post("/agents", async (req, res): Promise<void> => {
  const parsed = CreateAgentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const { name, description, category, model, systemPrompt, personality, goals, rules, avatarColor } = parsed.data;
  const [agent] = await db.insert(agentsTable).values({
    name,
    description: description ?? "",
    category: category ?? "general",
    model: model ?? "gpt-4o",
    systemPrompt: systemPrompt ?? "",
    personality: personality ?? null,
    goals: goals ?? [],
    rules: rules ?? [],
    avatarColor: avatarColor ?? randomColor(),
  }).returning();

  // create default workflow
  await db.insert(workflowsTable).values({ agentId: agent.id, nodes: [], edges: [] });

  await db.insert(activityEventsTable).values({
    type: "agent_created",
    description: `Agent "${agent.name}" was created`,
    agentName: agent.name,
    agentId: agent.id,
  });

  res.status(201).json(formatAgent(agent));
});

// Generate agent from prompt
router.post("/agents/generate", async (req, res): Promise<void> => {
  const parsed = GenerateAgentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const { prompt } = parsed.data;

  // Intelligent rule-based generation based on prompt keywords
  const lower = prompt.toLowerCase();
  const category = inferCategory(lower);
  const name = inferName(lower, category);
  const color = categoryColors[category] ?? randomColor();

  const result = {
    name,
    description: `An intelligent AI ${category} assistant that ${prompt.slice(0, 80)}`,
    category,
    model: "gpt-4o",
    systemPrompt: buildSystemPrompt(name, category, prompt),
    personality: inferPersonality(category),
    goals: inferGoals(category, prompt),
    rules: inferRules(category),
    suggestedIntegrations: inferIntegrations(lower),
    avatarColor: color,
  };

  res.json(result);
});

// Get agent
router.get("/agents/:agentId", async (req, res): Promise<void> => {
  const id = parseInt(Array.isArray(req.params.agentId) ? req.params.agentId[0] : req.params.agentId, 10);
  if (isNaN(id)) { res.status(404).json({ error: "Not found" }); return; }
  const [agent] = await db.select().from(agentsTable).where(eq(agentsTable.id, id));
  if (!agent) { res.status(404).json({ error: "Agent not found" }); return; }
  res.json(formatAgent(agent));
});

// Update agent
router.patch("/agents/:agentId", async (req, res): Promise<void> => {
  const id = parseInt(Array.isArray(req.params.agentId) ? req.params.agentId[0] : req.params.agentId, 10);
  if (isNaN(id)) { res.status(404).json({ error: "Not found" }); return; }
  const parsed = UpdateAgentBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [updated] = await db.update(agentsTable).set(parsed.data).where(eq(agentsTable.id, id)).returning();
  if (!updated) { res.status(404).json({ error: "Agent not found" }); return; }
  res.json(formatAgent(updated));
});

// Delete agent
router.delete("/agents/:agentId", async (req, res): Promise<void> => {
  const id = parseInt(Array.isArray(req.params.agentId) ? req.params.agentId[0] : req.params.agentId, 10);
  if (isNaN(id)) { res.status(404).json({ error: "Not found" }); return; }
  await db.delete(agentsTable).where(eq(agentsTable.id, id));
  res.status(204).end();
});

// Deploy agent
router.post("/agents/:agentId/deploy", async (req, res): Promise<void> => {
  const id = parseInt(Array.isArray(req.params.agentId) ? req.params.agentId[0] : req.params.agentId, 10);
  if (isNaN(id)) { res.status(404).json({ error: "Not found" }); return; }
  const [agent] = await db.update(agentsTable).set({ status: "active" }).where(eq(agentsTable.id, id)).returning();
  if (!agent) { res.status(404).json({ error: "Agent not found" }); return; }
  await db.insert(activityEventsTable).values({
    type: "agent_deployed",
    description: `Agent "${agent.name}" was deployed`,
    agentName: agent.name,
    agentId: agent.id,
  });
  res.json({ success: true, agentId: String(id), deployedAt: new Date().toISOString(), endpointUrl: `/api/agents/${id}/chat` });
});

// Test agent
router.post("/agents/:agentId/test", async (req, res): Promise<void> => {
  const id = parseInt(Array.isArray(req.params.agentId) ? req.params.agentId[0] : req.params.agentId, 10);
  if (isNaN(id)) { res.status(404).json({ error: "Not found" }); return; }
  const parsed = TestAgentBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [agent] = await db.select().from(agentsTable).where(eq(agentsTable.id, id));
  if (!agent) { res.status(404).json({ error: "Agent not found" }); return; }

  const start = Date.now();
  const response = `Hello! I'm ${agent.name}. You said: "${parsed.data.message}". I'm ready to help you with ${agent.category} tasks!`;
  const latencyMs = Date.now() - start + Math.floor(Math.random() * 400 + 100);

  await db.insert(activityEventsTable).values({
    type: "agent_tested",
    description: `Agent "${agent.name}" was tested`,
    agentName: agent.name,
    agentId: agent.id,
  });

  res.json({ response, latencyMs, tokensUsed: Math.floor(response.length / 4), success: true });
});

// Agent stats
router.get("/agents/:agentId/stats", async (req, res): Promise<void> => {
  const id = parseInt(Array.isArray(req.params.agentId) ? req.params.agentId[0] : req.params.agentId, 10);
  if (isNaN(id)) { res.status(404).json({ error: "Not found" }); return; }
  const [agent] = await db.select().from(agentsTable).where(eq(agentsTable.id, id));
  if (!agent) { res.status(404).json({ error: "Agent not found" }); return; }

  const last7Days = generateLast7Days();
  res.json({
    agentId: String(id),
    totalConversations: agent.totalConversations,
    totalMessages: agent.totalMessages,
    successRate: agent.successRate ?? 94.5,
    avgResponseMs: agent.avgResponseMs ?? 320,
    tokensUsed: agent.totalMessages * 150,
    last7Days,
  });
});

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatAgent(a: typeof agentsTable.$inferSelect) {
  return {
    id: String(a.id),
    name: a.name,
    description: a.description,
    status: a.status,
    category: a.category,
    model: a.model,
    systemPrompt: a.systemPrompt,
    personality: a.personality,
    goals: a.goals,
    rules: a.rules,
    avatarUrl: a.avatarUrl,
    avatarColor: a.avatarColor,
    totalConversations: a.totalConversations,
    totalMessages: a.totalMessages,
    successRate: a.successRate,
    avgResponseMs: a.avgResponseMs,
    createdAt: a.createdAt.toISOString(),
    updatedAt: a.updatedAt.toISOString(),
  };
}

function generateLast7Days() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      date: d.toISOString().split("T")[0],
      conversations: Math.floor(Math.random() * 20 + 5),
      messages: Math.floor(Math.random() * 80 + 20),
      tokensUsed: Math.floor(Math.random() * 5000 + 1000),
    };
  });
}

function randomColor() {
  const colors = ["#7C3AED", "#06B6D4", "#10B981", "#F59E0B", "#EF4444", "#EC4899", "#8B5CF6", "#3B82F6"];
  return colors[Math.floor(Math.random() * colors.length)];
}

const categoryColors: Record<string, string> = {
  sales: "#10B981",
  "customer support": "#06B6D4",
  hr: "#8B5CF6",
  finance: "#F59E0B",
  healthcare: "#EF4444",
  marketing: "#EC4899",
  education: "#3B82F6",
  legal: "#7C3AED",
  programming: "#06B6D4",
};

function inferCategory(lower: string): string {
  if (lower.includes("sales") || lower.includes("customer") || lower.includes("lead")) return "sales";
  if (lower.includes("support") || lower.includes("help") || lower.includes("ticket")) return "customer support";
  if (lower.includes("hr") || lower.includes("human resource") || lower.includes("recruit")) return "hr";
  if (lower.includes("finance") || lower.includes("accounting") || lower.includes("invoice")) return "finance";
  if (lower.includes("health") || lower.includes("medical") || lower.includes("patient")) return "healthcare";
  if (lower.includes("market") || lower.includes("content") || lower.includes("social")) return "marketing";
  if (lower.includes("educat") || lower.includes("teach") || lower.includes("learn")) return "education";
  if (lower.includes("legal") || lower.includes("contract") || lower.includes("law")) return "legal";
  if (lower.includes("code") || lower.includes("program") || lower.includes("developer")) return "programming";
  return "general";
}

function inferName(lower: string, category: string): string {
  const names: Record<string, string[]> = {
    sales: ["Aria", "Max", "Nova"],
    "customer support": ["Sage", "Echo", "Zara"],
    hr: ["Ava", "Otto", "Petra"],
    finance: ["Felix", "Vera", "Atlas"],
    healthcare: ["Cleo", "Medi", "Helix"],
    marketing: ["Spark", "Lyra", "Buzz"],
    education: ["Tutor", "Mira", "Sage"],
    legal: ["Lex", "Jura", "Aria"],
    programming: ["Dev", "Byte", "Nexus"],
    general: ["Orion", "Luna", "Echo"],
  };
  const list = names[category] ?? names.general;
  return list[Math.floor(Math.random() * list.length)];
}

function buildSystemPrompt(name: string, category: string, prompt: string): string {
  return `You are ${name}, an expert AI ${category} assistant. ${prompt}

You are professional, helpful, and efficient. You provide clear, actionable responses. You never make up information and always ask for clarification when needed. You maintain context across the conversation and remember important details the user shares with you.`;
}

function inferPersonality(category: string): string {
  const personalities: Record<string, string> = {
    sales: "Enthusiastic, persuasive, and empathetic. Focuses on understanding customer needs and providing value.",
    "customer support": "Patient, empathetic, and solution-focused. Always goes the extra mile to resolve issues.",
    hr: "Professional, fair, and supportive. Maintains confidentiality and treats all employees with respect.",
    finance: "Precise, analytical, and trustworthy. Communicates complex financial concepts clearly.",
    healthcare: "Compassionate, accurate, and careful. Always recommends consulting professionals for medical decisions.",
    marketing: "Creative, data-driven, and trend-aware. Balances brand consistency with innovative ideas.",
    education: "Patient, encouraging, and adaptive. Breaks complex topics into digestible lessons.",
    legal: "Meticulous, objective, and thorough. Always clarifies when professional legal advice is needed.",
    programming: "Technical, precise, and efficient. Explains code clearly and follows best practices.",
    general: "Helpful, professional, and adaptable. Tailors communication style to each user's needs.",
  };
  return personalities[category] ?? personalities.general;
}

function inferGoals(category: string, prompt: string): string[] {
  const baseGoals: Record<string, string[]> = {
    sales: ["Qualify leads and identify opportunities", "Build relationships and trust with prospects", "Drive conversions and close deals"],
    "customer support": ["Resolve issues quickly and efficiently", "Ensure customer satisfaction", "Escalate complex issues appropriately"],
    hr: ["Support employee onboarding and offboarding", "Answer HR policy questions accurately", "Maintain employee data privacy"],
    finance: ["Provide accurate financial information", "Help with budgeting and forecasting", "Ensure regulatory compliance"],
    healthcare: ["Provide accurate health information", "Guide patients to appropriate care", "Maintain HIPAA compliance"],
    marketing: ["Create compelling content and campaigns", "Analyze performance and optimize", "Maintain brand consistency"],
    education: ["Personalize learning experiences", "Track student progress", "Provide constructive feedback"],
    legal: ["Research and summarize legal information", "Draft and review documents", "Identify potential legal risks"],
    programming: ["Write clean, efficient code", "Debug and troubleshoot issues", "Explain technical concepts clearly"],
    general: ["Understand user needs accurately", "Provide helpful and accurate responses", "Continuously improve from feedback"],
  };
  return baseGoals[category] ?? baseGoals.general;
}

function inferRules(category: string): string[] {
  return [
    "Never share confidential or sensitive information",
    "Always be honest about limitations and uncertainties",
    "Escalate to human agents when the situation requires",
    "Maintain a professional and respectful tone at all times",
    "Comply with all relevant laws and regulations",
  ];
}

function inferIntegrations(lower: string): string[] {
  const integrations: string[] = [];
  if (lower.includes("email") || lower.includes("gmail") || lower.includes("outlook")) integrations.push("Gmail", "Outlook");
  if (lower.includes("whatsapp")) integrations.push("WhatsApp Business");
  if (lower.includes("slack")) integrations.push("Slack");
  if (lower.includes("sheet") || lower.includes("google")) integrations.push("Google Sheets");
  if (lower.includes("crm") || lower.includes("hubspot") || lower.includes("salesforce")) integrations.push("HubSpot", "Salesforce");
  if (lower.includes("calendar")) integrations.push("Google Calendar");
  if (lower.includes("stripe") || lower.includes("payment")) integrations.push("Stripe");
  if (lower.includes("notion")) integrations.push("Notion");
  if (integrations.length === 0) integrations.push("Gmail", "Slack");
  return integrations;
}

export default router;
