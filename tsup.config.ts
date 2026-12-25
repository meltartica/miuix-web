import { defineConfig } from "tsup";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom"],
  banner: {
    js: '"use client";',
  },
  onSuccess: async () => {
    fs.mkdirSync(path.resolve("dist/fonts"), { recursive: true });
    fs.copyFileSync(
      path.resolve("src/fonts/misans_latin.woff2"),
      path.resolve("dist/fonts/misans_latin.woff2"),
    );
    execSync("npx @tailwindcss/cli -i src/styles.css -o dist/styles.css --minify", {
      stdio: "inherit",
    });
  },
});
