import { defineConfig } from "vite";

export default defineConfig({
  // Relative base so the built site works on a GitHub Pages project page
  // (sandi215.github.io/jobguard-ai/) — absolute /assets/... would 404.
  base: "./",
  server: {
    port: 5174,
    host: "localhost",
  },
  preview: {
    port: 4173,
    host: "localhost",
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
