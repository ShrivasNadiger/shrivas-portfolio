import { defineConfig } from "vite";
import { pageHtml } from "./src/render.ts";

export default defineConfig({
  plugins: [
    {
      name: "prerender-page",
      // A function replacement keeps "$" in the content literal
      transformIndexHtml: (html) => html.replace("<!--page-->", () => pageHtml),
    },
  ],
});
