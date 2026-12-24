import { copyFileSync } from "node:fs";
import { defineConfig } from "vite";
import { webBundleBudgetPlugin } from "../../scripts/web-bundle-budget.mjs";

// The app and static legal pages both load these before first paint.
for (const [file, entry] of [["appearance.js", "appearance-browser"], ["appearance.css", "appearance.css"]]) {
  copyFileSync(new URL(import.meta.resolve(`@dustwave/admin-shell/${entry}`)), new URL(`./public/${file}`, import.meta.url));
}

export default defineConfig({ plugins: [webBundleBudgetPlugin()] });
