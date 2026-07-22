import { Router } from "express";

const router = Router();

const INTEGRATIONS = [
  { id: "gmail", name: "Gmail", category: "communication", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/gmail.svg", description: "Send and receive emails through Gmail" },
  { id: "outlook", name: "Outlook", category: "communication", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftoutlook.svg", description: "Microsoft Outlook email integration" },
  { id: "slack", name: "Slack", category: "communication", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/slack.svg", description: "Send messages and notifications to Slack" },
  { id: "discord", name: "Discord", category: "communication", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/discord.svg", description: "Connect your Discord server" },
  { id: "whatsapp", name: "WhatsApp Business", category: "communication", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/whatsapp.svg", description: "Automate WhatsApp Business messaging" },
  { id: "telegram", name: "Telegram", category: "communication", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/telegram.svg", description: "Create Telegram bots and send messages" },
  { id: "notion", name: "Notion", category: "productivity", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/notion.svg", description: "Read and write Notion pages and databases" },
  { id: "google-drive", name: "Google Drive", category: "storage", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googledrive.svg", description: "Access and manage Google Drive files" },
  { id: "google-sheets", name: "Google Sheets", category: "productivity", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlesheets.svg", description: "Read and write Google Sheets data" },
  { id: "dropbox", name: "Dropbox", category: "storage", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/dropbox.svg", description: "Access Dropbox files and folders" },
  { id: "hubspot", name: "HubSpot", category: "crm", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/hubspot.svg", description: "Manage HubSpot contacts and deals" },
  { id: "salesforce", name: "Salesforce", category: "crm", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/salesforce.svg", description: "Sync with Salesforce CRM" },
  { id: "airtable", name: "Airtable", category: "productivity", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/airtable.svg", description: "Read and write Airtable bases" },
  { id: "shopify", name: "Shopify", category: "ecommerce", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/shopify.svg", description: "Access Shopify store data" },
  { id: "woocommerce", name: "WooCommerce", category: "ecommerce", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/woocommerce.svg", description: "Connect your WooCommerce store" },
  { id: "stripe", name: "Stripe", category: "payments", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/stripe.svg", description: "Process payments and manage subscriptions" },
  { id: "paypal", name: "PayPal", category: "payments", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/paypal.svg", description: "PayPal payment processing" },
  { id: "zapier", name: "Zapier", category: "automation", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/zapier.svg", description: "Connect 5000+ apps with Zapier" },
  { id: "make", name: "Make (Integromat)", category: "automation", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/make.svg", description: "Advanced workflow automation" },
  { id: "n8n", name: "n8n", category: "automation", connected: false, iconUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/n8n.svg", description: "Self-hosted workflow automation" },
];

// In-memory connection state (in production this would be per-user in DB)
const connectedIntegrations = new Set<string>();

router.get("/integrations", async (req, res): Promise<void> => {
  res.json(INTEGRATIONS.map((i) => ({ ...i, connected: connectedIntegrations.has(i.id) })));
});

router.post("/integrations/:integrationId/connect", async (req, res): Promise<void> => {
  const integrationId = Array.isArray(req.params.integrationId) ? req.params.integrationId[0] : req.params.integrationId;
  const integration = INTEGRATIONS.find((i) => i.id === integrationId);
  if (!integration) { res.status(404).json({ error: "Integration not found" }); return; }

  if (connectedIntegrations.has(integrationId)) {
    connectedIntegrations.delete(integrationId);
  } else {
    connectedIntegrations.add(integrationId);
  }

  res.json({ ...integration, connected: connectedIntegrations.has(integrationId) });
});

export default router;
