import { Router } from "express";
import { eq } from "drizzle-orm";
import { db, workflowsTable } from "@workspace/db";
import { SaveWorkflowBody } from "@workspace/api-zod";

const router = Router();

function parseId(raw: string | string[]): number {
  return parseInt(Array.isArray(raw) ? raw[0] : raw, 10);
}

// Get workflow for an agent
router.get("/agents/:agentId/workflow", async (req, res): Promise<void> => {
  const agentId = parseId(req.params.agentId);
  if (isNaN(agentId)) { res.status(404).json({ error: "Not found" }); return; }
  const [wf] = await db.select().from(workflowsTable).where(eq(workflowsTable.agentId, agentId));
  if (!wf) {
    // Auto-create a default workflow
    const [created] = await db.insert(workflowsTable).values({
      agentId,
      nodes: [],
      edges: [],
    }).returning();
    res.json(formatWorkflow(created));
    return;
  }
  res.json(formatWorkflow(wf));
});

// Save workflow for an agent
router.put("/agents/:agentId/workflow", async (req, res): Promise<void> => {
  const agentId = parseId(req.params.agentId);
  if (isNaN(agentId)) { res.status(404).json({ error: "Not found" }); return; }
  const parsed = SaveWorkflowBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }

  const existing = await db.select().from(workflowsTable).where(eq(workflowsTable.agentId, agentId));
  let wf;
  if (existing.length === 0) {
    [wf] = await db.insert(workflowsTable).values({
      agentId,
      nodes: parsed.data.nodes as any,
      edges: parsed.data.edges as any,
    }).returning();
  } else {
    [wf] = await db.update(workflowsTable).set({
      nodes: parsed.data.nodes as any,
      edges: parsed.data.edges as any,
    }).where(eq(workflowsTable.agentId, agentId)).returning();
  }
  res.json(formatWorkflow(wf!));
});

function formatWorkflow(wf: typeof workflowsTable.$inferSelect) {
  return {
    id: String(wf.id),
    agentId: String(wf.agentId),
    nodes: (wf.nodes as any) ?? [],
    edges: (wf.edges as any) ?? [],
    updatedAt: wf.updatedAt.toISOString(),
  };
}

export default router;
