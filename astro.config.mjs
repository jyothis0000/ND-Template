// @ts-check
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
  // Links load on hover, like next/link's prefetch in the Next.js version.
  prefetch: { prefetchAll: true },
});
