import { existsSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Landing + auth pages only (no multi-template gallery).
const authPages = Object.fromEntries(
  ["signup", "signin"]
    .filter((dir) => existsSync(`${dir}/index.html`))
    .map((dir) => [dir, `${dir}/index.html`]),
);

export default defineConfig({
  // Relative asset paths, so the build works on GitHub Pages, Netlify or any folder.
  base: "./",
  plugins: [react()],
  build: { rollupOptions: { input: { index: "index.html", ...authPages } } },
});
