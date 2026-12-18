// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  site: "https://playheadapp.com",
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: cloudflare({
    // Let Vite handle development modules before the Worker's catch-all route.
    configPath: import.meta.env.DEV ? "./wrangler.dev.jsonc" : undefined,
  }),
});
