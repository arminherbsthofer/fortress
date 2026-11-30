import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  const baseUrl = process.env.OLLAMA_BASE_URL;
  if (!baseUrl) return;

  pi.registerProvider("local", {
    name: "Local",
    baseUrl,
    apiKey: "local",
    api: "openai-completions",
    models: [
      {
        type: "chat",
        id: "atlas",
        name: "Atlas",
        reasoning: true,
        thinkingLevelMap: { off: "none", xhigh: "xhigh" },
        input: ["text", "image"],
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
        contextWindow: 262144,
        maxTokens: 32000,
      },
    ],
  });
}
