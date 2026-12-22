import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// The "add a project" form lives in admin/, which is git-ignored and exists only on
// the owner's computer. The path is a variable so CI can build without the folder.
async function localAdmin(): Promise<Plugin[]> {
  const file = new URL("./admin/server.ts", import.meta.url);
  if (!existsSync(fileURLToPath(file))) return [];
  const { adminPlugin } = (await import(file.href)) as { adminPlugin: () => Plugin };
  return [adminPlugin()];
}

// base "./" keeps every asset path relative, so the build works on
// https://<user>.github.io/Portofolio/ as well as on a custom domain.
export default defineConfig(async ({ command }) => ({
  base: "./",
  plugins: [react(), ...(command === "serve" ? await localAdmin() : [])],
}));
