import astroWorker from "@astrojs/cloudflare/entrypoints/server";
import { trackAICrawlerResponse } from "@datafast/ai-crawl";
import { trackAIVisit } from "./lib/ai-visits";

interface Env {
  ASSETS: Fetcher;
  PUBLIC_DATAFAST_WEBSITE_ID?: string;
  PUBLIC_DATAFAST_DOMAIN?: string;
  SKAYLE_CRAWLER_KEY?: string;
}

export default {
  async fetch(request, env, ctx) {
    const response = await astroWorker.fetch(request, env, ctx);

    if (env.PUBLIC_DATAFAST_WEBSITE_ID) {
      // Keep background requests alive after Cloudflare returns the response.
      trackAICrawlerResponse(request, response, ctx.waitUntil.bind(ctx), {
        websiteId: env.PUBLIC_DATAFAST_WEBSITE_ID,
        domain: env.PUBLIC_DATAFAST_DOMAIN ?? "playheadapp.com",
      });
    }

    trackAIVisit(
      request,
      response.status,
      env.SKAYLE_CRAWLER_KEY,
      ctx.waitUntil.bind(ctx),
    );

    return response;
  },
} satisfies ExportedHandler<Env>;
