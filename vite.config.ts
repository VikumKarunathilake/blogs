import { execFile } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";

const base = process.env.VITE_BASE_PATH ?? "/blogs/";
const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const postsDirectory = path.join(projectRoot, "_posts");
const contentPreparationScript = path.join(
  projectRoot,
  "scripts",
  "prepare-content.ts",
);
const markdownPages = new Set([
  path.join(projectRoot, "about.md"),
  path.join(projectRoot, "index.md"),
]);

function refreshMarkdownContent(): Plugin {
  return {
    name: "refresh-markdown-content",
    async handleHotUpdate({ file, server }) {
      const changedFile = path.resolve(file);
      const isPost =
        changedFile.startsWith(`${postsDirectory}${path.sep}`) &&
        changedFile.endsWith(".md");
      if (
        !isPost &&
        !markdownPages.has(changedFile) &&
        changedFile !== contentPreparationScript
      ) {
        return;
      }

      await new Promise<void>((resolve, reject) => {
        execFile(
          process.execPath,
          [contentPreparationScript],
          { cwd: projectRoot },
          (error) => (error ? reject(error) : resolve()),
        );
      });
      server.ws.send({ type: "full-reload" });
      return [];
    },
  };
}

export default defineConfig({
  base,
  resolve: {
    alias: {
      "@": path.join(projectRoot, "src"),
    },
  },
  define: {
    __SITE_BASE_URL__: JSON.stringify(base),
  },
  plugins: [react(), refreshMarkdownContent(), tailwindcss()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
