import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    outDir: "dist",
    target: "es2022",
    minify: "esbuild",
  },
  server: {
    port: 5173,
    host: true,
  },
});
