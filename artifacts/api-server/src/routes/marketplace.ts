import { Router } from "express";
import { desc, ilike, eq } from "drizzle-orm";
import { db, marketplaceListingsTable, agentsTable, activityEventsTable } from "@workspace/db";
import { PublishToMarketplaceBody } from "@workspace/api-zod";

const router = Router();

function parseId(raw: string | string[]): number {
  return parseInt(Array.isArray(raw) ? raw[0] : raw, 10);
}

// List marketplace agents
router.get("/marketplace", async (req, res): Promise<void> => {
  const { category, search, sort } = req.query as { category?: string; search?: string; sort?: string };
  let listings = await db.select().from(marketplaceListingsTable).orderBy(desc(marketplaceListingsTable.installs));
  if (category) listings = listings.filter((l) => l.category.toLowerCase() === category.toLowerCase());
  if (search) listings = listings.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.description.toLowerCase().includes(search.toLowerCase())
  );
  if (sort === "newest") listings.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  if (sort === "rating") listings.sort((a, b) => b.rating - a.rating);
  res.json(listings.map(formatListing));
});

// Install marketplace agent
router.post("/marketplace/:listingId/install", async (req, res): Promise<void> => {
  const listingId = parseId(req.params.listingId);
  if (isNaN(listingId)) { res.status(404).json({ error: "Not found" }); return; }
  const [listing] = await db.select().from(marketplaceListingsTable).where(eq(marketplaceListingsTable.id, listingId));
  if (!listing) { res.status(404).json({ error: "Listing not found" }); return; }

  // Install = clone the agent
  const [newAgent] = await db.insert(agentsTable).values({
    name: listing.name,
    description: listing.description,
    category: listing.category,
    model: "gpt-4o",
    systemPrompt: `You are ${listing.name}, an expert ${listing.category} assistant. ${listing.description}`,
    avatarColor: listing.avatarColor,
    goals: [],
    rules: [],
  }).returning();

  await db.update(marketplaceListingsTable).set({ installs: listing.installs + 1 }).where(eq(marketplaceListingsTable.id, listingId));

  await db.insert(activityEventsTable).values({
    type: "marketplace_install",
    description: `Installed "${listing.name}" from marketplace`,
    agentName: listing.name,
    agentId: newAgent.id,
  });

  res.status(201).json({
    id: String(newAgent.id),
    name: newAgent.name,
    description: newAgent.description,
    status: newAgent.status,
    category: newAgent.category,
    model: newAgent.model,
    systemPrompt: newAgent.systemPrompt,
    personality: newAgent.personality,
    goals: newAgent.goals,
    rules: newAgent.rules,
    avatarUrl: newAgent.avatarUrl,
    avatarColor: newAgent.avatarColor,
    totalConversations: newAgent.totalConversations,
    totalMessages: newAgent.totalMessages,
    successRate: newAgent.successRate,
    avgResponseMs: newAgent.avgResponseMs,
    createdAt: newAgent.createdAt.toISOString(),
    updatedAt: newAgent.updatedAt.toISOString(),
  });
});

// Publish agent to marketplace
router.post("/marketplace/publish", async (req, res): Promise<void> => {
  const parsed = PublishToMarketplaceBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }

  const agentId = parseId(parsed.data.agentId);
  const [agent] = await db.select().from(agentsTable).where(eq(agentsTable.id, agentId));
  if (!agent) { res.status(404).json({ error: "Agent not found" }); return; }

  const [listing] = await db.insert(marketplaceListingsTable).values({
    agentId,
    name: agent.name,
    description: agent.description,
    category: agent.category,
    author: "You",
    rating: 0,
    installs: 0,
    price: parsed.data.price,
    avatarColor: agent.avatarColor,
    tags: parsed.data.tags,
  }).returning();

  res.status(201).json(formatListing(listing));
});

function formatListing(l: typeof marketplaceListingsTable.$inferSelect) {
  return {
    id: String(l.id),
    name: l.name,
    description: l.description,
    category: l.category,
    author: l.author,
    rating: l.rating,
    installs: l.installs,
    price: l.price,
    avatarColor: l.avatarColor,
    tags: l.tags,
    createdAt: l.createdAt.toISOString(),
  };
}

export default router;
