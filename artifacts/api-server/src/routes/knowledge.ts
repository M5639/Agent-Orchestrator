import { Router } from "express";
import { eq, and } from "drizzle-orm";
import { db, knowledgeDocsTable, activityEventsTable, agentsTable } from "@workspace/db";
import { AddKnowledgeDocBody } from "@workspace/api-zod";

const router = Router();

function parseId(raw: string | string[]): number {
  return parseInt(Array.isArray(raw) ? raw[0] : raw, 10);
}

// List knowledge docs for an agent
router.get("/agents/:agentId/knowledge", async (req, res): Promise<void> => {
  const agentId = parseId(req.params.agentId);
  if (isNaN(agentId)) { res.status(404).json({ error: "Not found" }); return; }
  const docs = await db.select().from(knowledgeDocsTable).where(eq(knowledgeDocsTable.agentId, agentId));
  res.json(docs.map(formatDoc));
});

// Add a knowledge doc
router.post("/agents/:agentId/knowledge", async (req, res): Promise<void> => {
  const agentId = parseId(req.params.agentId);
  if (isNaN(agentId)) { res.status(404).json({ error: "Not found" }); return; }
  const parsed = AddKnowledgeDocBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }

  const [doc] = await db.insert(knowledgeDocsTable).values({
    agentId,
    name: parsed.data.name,
    type: parsed.data.type,
    content: parsed.data.content ?? null,
    url: parsed.data.url ?? null,
    status: "processing",
    sizeBytes: parsed.data.content ? parsed.data.content.length : null,
    chunkCount: null,
  }).returning();

  // Simulate processing
  setTimeout(async () => {
    await db.update(knowledgeDocsTable).set({
      status: "ready",
      chunkCount: Math.floor(Math.random() * 50 + 10),
    }).where(eq(knowledgeDocsTable.id, doc.id));
  }, 2000);

  const [agent] = await db.select().from(agentsTable).where(eq(agentsTable.id, agentId));
  if (agent) {
    await db.insert(activityEventsTable).values({
      type: "knowledge_added",
      description: `Document "${doc.name}" added to "${agent.name}"`,
      agentName: agent.name,
      agentId: agent.id,
    });
  }

  res.status(201).json(formatDoc(doc));
});

// Delete a knowledge doc
router.delete("/agents/:agentId/knowledge/:docId", async (req, res): Promise<void> => {
  const agentId = parseId(req.params.agentId);
  const docId = parseId(req.params.docId);
  if (isNaN(agentId) || isNaN(docId)) { res.status(404).json({ error: "Not found" }); return; }
  await db.delete(knowledgeDocsTable).where(and(eq(knowledgeDocsTable.id, docId), eq(knowledgeDocsTable.agentId, agentId)));
  res.status(204).end();
});

function formatDoc(d: typeof knowledgeDocsTable.$inferSelect) {
  return {
    id: String(d.id),
    agentId: String(d.agentId),
    name: d.name,
    type: d.type,
    status: d.status,
    sizeBytes: d.sizeBytes,
    chunkCount: d.chunkCount,
    url: d.url,
    createdAt: d.createdAt.toISOString(),
  };
}

export default router;
