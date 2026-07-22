import { Router } from "express";
import { eq, and, desc } from "drizzle-orm";
import { db, conversationsTable, messagesTable, agentsTable, activityEventsTable } from "@workspace/db";
import { SendMessageBody, CreateConversationBody } from "@workspace/api-zod";

const router = Router();

function parseId(raw: string | string[]): number {
  return parseInt(Array.isArray(raw) ? raw[0] : raw, 10);
}

// List conversations for an agent
router.get("/agents/:agentId/conversations", async (req, res): Promise<void> => {
  const agentId = parseId(req.params.agentId);
  if (isNaN(agentId)) { res.status(404).json({ error: "Not found" }); return; }
  const convs = await db.select().from(conversationsTable)
    .where(eq(conversationsTable.agentId, agentId))
    .orderBy(desc(conversationsTable.updatedAt));
  res.json(convs.map(formatConversation));
});

// Create conversation (send first message)
router.post("/agents/:agentId/conversations", async (req, res): Promise<void> => {
  const agentId = parseId(req.params.agentId);
  if (isNaN(agentId)) { res.status(404).json({ error: "Not found" }); return; }
  const parsed = CreateConversationBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }

  const [agent] = await db.select().from(agentsTable).where(eq(agentsTable.id, agentId));
  if (!agent) { res.status(404).json({ error: "Agent not found" }); return; }

  const [conv] = await db.insert(conversationsTable).values({
    agentId,
    title: parsed.data.content.slice(0, 50) || "New Conversation",
    messageCount: 0,
    lastMessage: parsed.data.content,
  }).returning();

  // Insert user message
  await db.insert(messagesTable).values({
    conversationId: conv.id,
    agentId,
    role: "user",
    content: parsed.data.content,
    tokensUsed: Math.floor(parsed.data.content.length / 4),
    latencyMs: 0,
  });

  // Generate assistant reply
  const replyContent = `I'm ${agent.name} and I'm here to help! You said: "${parsed.data.content}". How can I assist you further?`;
  await db.insert(messagesTable).values({
    conversationId: conv.id,
    agentId,
    role: "assistant",
    content: replyContent,
    tokensUsed: Math.floor(replyContent.length / 4),
    latencyMs: Math.floor(Math.random() * 400 + 100),
  });

  await db.update(conversationsTable).set({ messageCount: 2, lastMessage: replyContent }).where(eq(conversationsTable.id, conv.id));
  await db.update(agentsTable).set({
    totalConversations: agent.totalConversations + 1,
    totalMessages: agent.totalMessages + 2,
  }).where(eq(agentsTable.id, agentId));

  await db.insert(activityEventsTable).values({
    type: "conversation_started",
    description: `New conversation started with "${agent.name}"`,
    agentName: agent.name,
    agentId: agent.id,
  });

  const [updated] = await db.select().from(conversationsTable).where(eq(conversationsTable.id, conv.id));
  res.status(201).json(formatConversation(updated));
});

// List messages in a conversation
router.get("/agents/:agentId/conversations/:conversationId/messages", async (req, res): Promise<void> => {
  const agentId = parseId(req.params.agentId);
  const conversationId = parseId(req.params.conversationId);
  if (isNaN(agentId) || isNaN(conversationId)) { res.status(404).json({ error: "Not found" }); return; }
  const msgs = await db.select().from(messagesTable)
    .where(and(eq(messagesTable.conversationId, conversationId), eq(messagesTable.agentId, agentId)));
  res.json(msgs.map(formatMessage));
});

// Send message in a conversation
router.post("/agents/:agentId/conversations/:conversationId/messages", async (req, res): Promise<void> => {
  const agentId = parseId(req.params.agentId);
  const conversationId = parseId(req.params.conversationId);
  if (isNaN(agentId) || isNaN(conversationId)) { res.status(404).json({ error: "Not found" }); return; }
  const parsed = SendMessageBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }

  const [agent] = await db.select().from(agentsTable).where(eq(agentsTable.id, agentId));
  if (!agent) { res.status(404).json({ error: "Agent not found" }); return; }

  await db.insert(messagesTable).values({
    conversationId,
    agentId,
    role: "user",
    content: parsed.data.content,
    tokensUsed: Math.floor(parsed.data.content.length / 4),
    latencyMs: 0,
  });

  const replyContent = `Thank you for your message: "${parsed.data.content.slice(0, 60)}". I'm processing your request and will provide a detailed response.`;
  const [reply] = await db.insert(messagesTable).values({
    conversationId,
    agentId,
    role: "assistant",
    content: replyContent,
    tokensUsed: Math.floor(replyContent.length / 4),
    latencyMs: Math.floor(Math.random() * 400 + 100),
  }).returning();

  const [conv] = await db.select().from(conversationsTable).where(eq(conversationsTable.id, conversationId));
  if (conv) {
    await db.update(conversationsTable).set({
      messageCount: conv.messageCount + 2,
      lastMessage: replyContent,
    }).where(eq(conversationsTable.id, conversationId));
  }

  res.json(formatMessage(reply));
});

function formatConversation(c: typeof conversationsTable.$inferSelect) {
  return {
    id: String(c.id),
    agentId: String(c.agentId),
    title: c.title,
    messageCount: c.messageCount,
    lastMessage: c.lastMessage,
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
  };
}

function formatMessage(m: typeof messagesTable.$inferSelect) {
  return {
    id: String(m.id),
    conversationId: String(m.conversationId),
    role: m.role,
    content: m.content,
    tokensUsed: m.tokensUsed,
    latencyMs: m.latencyMs,
    createdAt: m.createdAt.toISOString(),
  };
}

export default router;
