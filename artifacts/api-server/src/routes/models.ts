import { Router } from "express";

const router = Router();

const MODELS = [
  { id: "gpt-4o", name: "GPT-4o", provider: "openai", contextWindow: 128000, inputCostPer1k: 0.005, outputCostPer1k: 0.015, available: true, description: "Most capable OpenAI model, best for complex tasks" },
  { id: "gpt-4o-mini", name: "GPT-4o Mini", provider: "openai", contextWindow: 128000, inputCostPer1k: 0.00015, outputCostPer1k: 0.0006, available: true, description: "Fast and affordable for simpler tasks" },
  { id: "claude-3-5-sonnet", name: "Claude 3.5 Sonnet", provider: "anthropic", contextWindow: 200000, inputCostPer1k: 0.003, outputCostPer1k: 0.015, available: true, description: "Excellent reasoning and instruction following" },
  { id: "claude-3-haiku", name: "Claude 3 Haiku", provider: "anthropic", contextWindow: 200000, inputCostPer1k: 0.00025, outputCostPer1k: 0.00125, available: true, description: "Fast and cost-effective Claude model" },
  { id: "gemini-1.5-pro", name: "Gemini 1.5 Pro", provider: "google", contextWindow: 1000000, inputCostPer1k: 0.00125, outputCostPer1k: 0.005, available: true, description: "Longest context window, great for documents" },
  { id: "gemini-flash", name: "Gemini 1.5 Flash", provider: "google", contextWindow: 1000000, inputCostPer1k: 0.000075, outputCostPer1k: 0.0003, available: true, description: "Ultra-fast and affordable" },
  { id: "deepseek-chat", name: "DeepSeek Chat", provider: "deepseek", contextWindow: 32768, inputCostPer1k: 0.00014, outputCostPer1k: 0.00028, available: true, description: "Cost-effective with strong coding abilities" },
  { id: "grok-2", name: "Grok 2", provider: "xai", contextWindow: 131072, inputCostPer1k: 0.002, outputCostPer1k: 0.01, available: true, description: "Real-time information access" },
  { id: "mistral-large", name: "Mistral Large", provider: "mistral", contextWindow: 32768, inputCostPer1k: 0.002, outputCostPer1k: 0.006, available: true, description: "Strong multilingual and reasoning capabilities" },
  { id: "llama-3", name: "Llama 3 (Ollama)", provider: "ollama", contextWindow: 8192, inputCostPer1k: 0, outputCostPer1k: 0, available: false, description: "Run locally with Ollama — free and private" },
];

router.get("/models", async (req, res): Promise<void> => {
  res.json(MODELS);
});

export default router;
