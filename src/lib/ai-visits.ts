const AI_BOT =
  /ChatGPT-User|OAI-SearchBot|GPTBot|Claude-User|Claude-SearchBot|ClaudeBot|Perplexity-User|PerplexityBot|Google-Agent|Google-GeminiNotebook|MistralAI-User|MistralAI-Index|MistralAI-Training|meta-externalfetcher|meta-webindexer|meta-externalagent|Amzn-User|Amzn-SearchBot|Amazonbot|DuckAssistBot|CCBot/i;
const AI_ANSWER =
  /(^|[/.])(chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|chat\.mistral\.ai|chat\.deepseek\.com|grok\.com|meta\.ai)(\/|$)/i;
const FILE =
  /\.(?:avif|css|gif|ico|jpe?g|js|json|map|mp4|png|svg|webmanifest|webp|woff2?)$/i;

function deviceOf(ua: string) {
  if (/ipad|tablet|kindle|silk\/|android(?!.*mobile)/i.test(ua)) return "tablet";
  if (/mobi|iphone|ipod|windows phone/i.test(ua)) return "mobile";
  if (/windows nt|macintosh|x11|linux/i.test(ua)) return "desktop";
  return undefined;
}

/**
 * Reports AI crawlers, and people arriving from AI answers, to Skayle in the background.
 * Does nothing without a key. Never sends a person's IP or user agent.
 */
export function trackAIVisit(
  request: Request,
  status: number,
  key: string | undefined,
  waitUntil: (promise: Promise<unknown>) => void,
) {
  if (!key) return;

  const { origin, pathname, searchParams } = new URL(request.url);
  const ua = request.headers.get("user-agent") ?? "";
  const referer = request.headers.get("referer") ?? "";
  const source = [searchParams.get("utm_source") ?? "", referer].find((value) =>
    AI_ANSWER.test(value),
  );
  const isBot = AI_BOT.test(ua);
  if ((!isBot && !source) || FILE.test(pathname)) return;

  const visitor = isBot
    ? { ua, ip: request.headers.get("cf-connecting-ip") ?? undefined }
    : {
        source,
        country: request.headers.get("cf-ipcountry") ?? undefined,
        device: deviceOf(ua),
      };

  waitUntil(
    fetch("https://crawlers.skayle.ai/v1/visits", {
      method: "POST",
      headers: { authorization: `Bearer ${key}` },
      body: JSON.stringify({ url: origin + pathname, status, ...visitor }),
      signal: AbortSignal.timeout(3000),
    })
      .then((response) => response.body?.cancel())
      .catch(() => {}),
  );
}
