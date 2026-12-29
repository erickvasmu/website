import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.erickvasm.com",
  integrations: [sitemap(), icon()],
  vite: {
    plugins: [tailwindcss()],
  },
  prefetch: true,
  build: {
    minify: true,
  },
});
