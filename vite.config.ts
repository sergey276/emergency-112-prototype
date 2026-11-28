import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative base – the app uses HashRouter, so it works from any sub-path (GitHub Pages).
  base: "./",
  plugins: [react(), tailwindcss()],
  // Reachable from a phone or tablet on the same Wi-Fi (the "Network" URL printed by `npm run dev`).
  // Speech recognition needs a secure context, so over http on the LAN the voice fallback is used.
  server: {
    host: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
