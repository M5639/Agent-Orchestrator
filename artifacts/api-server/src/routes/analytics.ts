import { Router } from "express";
import { desc } from "drizzle-orm";
import { db, agentsTable, activityEventsTable } from "@workspace/db";

const router = Router();

// Analytics overview
router.get("/analytics/overview", async (req, res): Promise<void> => {
  const agents = await db.select().from(agentsTable).orderBy(desc(agentsTable.totalConversations));

  const totalAgents = agents.length;
  const activeAgents = agents.filter((a) => a.status === "active").length;
  const totalConversations = agents.reduce((s, a) => s + a.totalConversations, 0);
  const totalMessages = agents.reduce((s, a) => s + a.totalMessages, 0);
  const avgSuccessRate = agents.length > 0
    ? agents.reduce((s, a) => s + (a.successRate ?? 94), 0) / agents.length
    : 94.5;
  const avgResponseMs = agents.length > 0
    ? agents.reduce((s, a) => s + (a.avgResponseMs ?? 320), 0) / agents.length
    : 320;
  const totalTokensUsed = totalMessages * 150;
  const estimatedCost = totalTokensUsed * 0.00001;

  const topAgents = agents.slice(0, 5).map((a) => ({
    id: String(a.id),
    name: a.name,
    conversations: a.totalConversations,
    successRate: a.successRate ?? 94.5,
    avatarColor: a.avatarColor,
  }));

  res.json({
    totalAgents,
    activeAgents,
    totalConversations,
    totalMessages,
    successRate: Math.round(avgSuccessRate * 10) / 10,
    avgResponseMs: Math.round(avgResponseMs),
    totalTokensUsed,
    estimatedCost: Math.round(estimatedCost * 100) / 100,
    topAgents,
  });
});

// Usage timeline
router.get("/analytics/usage", async (req, res): Promise<void> => {
  const { period = "7d" } = req.query as { period?: string };
  const days = period === "90d" ? 90 : period === "30d" ? 30 : 7;

  const data = Array.from({ length: days }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (days - 1 - i));
    return {
      date: d.toISOString().split("T")[0],
      conversations: Math.floor(Math.random() * 30 + 10),
      messages: Math.floor(Math.random() * 120 + 40),
      tokensUsed: Math.floor(Math.random() * 8000 + 2000),
    };
  });

  res.json(data);
});

// Recent activity
router.get("/analytics/activity", async (req, res): Promise<void> => {
  const events = await db.select().from(activityEventsTable)
    .orderBy(desc(activityEventsTable.createdAt))
    .limit(20);
  res.json(events.map((e) => ({
    id: String(e.id),
    type: e.type,
    description: e.description,
    agentName: e.agentName,
    agentId: e.agentId ? String(e.agentId) : null,
    createdAt: e.createdAt.toISOString(),
  })));
});

export default router;
