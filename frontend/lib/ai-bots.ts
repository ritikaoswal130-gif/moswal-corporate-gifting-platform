/**
 * AI training / answer-engine crawlers we do not allow.
 * Normal search engines (Googlebot, Bingbot) are NOT listed and stay allowed.
 * Used by both robots.txt (polite request) and proxy.ts (enforced 403).
 */
export const AI_BOTS = [
  // OpenAI
  "GPTBot", "ChatGPT-User", "OAI-SearchBot",
  // Anthropic
  "ClaudeBot", "Claude-Web", "Claude-User", "Claude-SearchBot", "anthropic-ai",
  // Perplexity
  "PerplexityBot", "Perplexity-User",
  // Google / Apple AI-training opt-outs (robots tokens: they do not change normal Google Search)
  "Google-Extended", "Applebot-Extended", "GoogleOther",
  // Meta, Amazon, ByteDance, Common Crawl and other dataset builders
  "meta-externalagent", "meta-externalfetcher", "Amazonbot", "Bytespider", "CCBot",
  "cohere-ai", "cohere-training-data-crawler", "Diffbot", "ImagesiftBot", "Omgilibot",
  "Timpibot", "YouBot", "PetalBot", "AI2Bot", "Ai2Bot-Dolma", "DuckAssistBot", "MistralAI-User",
] as const;
