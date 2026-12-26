import { defineConfig } from "tsup";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

function emitTreeShakeableIcons() {
  const srcSymbolsDir = path.resolve("src/icons/symbols");
  if (!fs.existsSync(srcSymbolsDir)) return;

  const outIconsDir = path.resolve("dist/icons");
  const outSymbolsDir = path.join(outIconsDir, "symbols");
  fs.mkdirSync(outSymbolsDir, { recursive: true });

  const files = fs
    .readdirSync(srcSymbolsDir)
    .filter((f) => f.endsWith(".ts"))
    .sort();
  const names: string[] = [];

  for (const file of files) {
    const name = file.slice(0, -3);
    names.push(name);
    const raw = fs.readFileSync(path.join(srcSymbolsDir, file), "utf8");
    const m = raw.match(/export const \w+:\s*VariableSymbol\s*=\s*(\{[\s\S]*\});\s*$/);
    if (!m) throw new Error(`Failed to parse icon file: ${file}`);
    const obj = m[1];
    fs.writeFileSync(path.join(outSymbolsDir, `${name}.js`), `export const ${name} = ${obj};\n`, "utf8");
    fs.writeFileSync(path.join(outSymbolsDir, `${name}.cjs`), `"use strict";\nexports.${name} = ${obj};\n`, "utf8");
    fs.writeFileSync(
      path.join(outSymbolsDir, `${name}.d.ts`),
      `import type { VariableSymbol } from "../../index";\nexport declare const ${name}: VariableSymbol;\n`,
      "utf8",
    );
  }

  // Pure named re-export barrel (100% tree-shakeable with sideEffects: false).
  fs.writeFileSync(
    path.join(outIconsDir, "index.js"),
    names.map((n) => `export { ${n} } from "./symbols/${n}.js";`).join("\n") + "\n",
    "utf8",
  );
  fs.writeFileSync(
    path.join(outIconsDir, "index.cjs"),
    `"use strict";\n` +
      names.map((n) => `Object.defineProperty(exports, "${n}", { enumerable: true, get: () => require("./symbols/${n}.cjs").${n} });`).join("\n") +
      "\n",
    "utf8",
  );
  fs.writeFileSync(
    path.join(outIconsDir, "index.d.ts"),
    names.map((n) => `export { ${n} } from "./symbols/${n}";`).join("\n") + "\n",
    "utf8",
  );

  // Opt-in gallery catalog (`miuix-web/icons/all`).
  fs.writeFileSync(
    path.join(outIconsDir, "all.js"),
    names.map((n) => `import { ${n} } from "./symbols/${n}.js";`).join("\n") +
      `\nexport const AllSymbols = [\n  ${names.join(",\n  ")}\n];\n` +
      `export const MiuixIcons = {\n  ${names.join(",\n  ")}\n};\n`,
    "utf8",
  );
  fs.writeFileSync(
    path.join(outIconsDir, "all.cjs"),
    `"use strict";\n` +
      names.map((n) => `const { ${n} } = require("./symbols/${n}.cjs");`).join("\n") +
      `\nexports.AllSymbols = [\n  ${names.join(",\n  ")}\n];\n` +
      `exports.MiuixIcons = {\n  ${names.join(",\n  ")}\n};\n`,
    "utf8",
  );
  fs.writeFileSync(
    path.join(outIconsDir, "all.d.ts"),
    `import type { VariableSymbol } from "../index";\n` +
      names.map((n) => `import { ${n} } from "./symbols/${n}";`).join("\n") +
      `\nexport declare const AllSymbols: readonly VariableSymbol[];\n` +
      `export declare const MiuixIcons: {\n  ${names.map((n) => `readonly ${n}: typeof ${n};`).join("\n  ")}\n};\n`,
    "utf8",
  );
}

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom"],
  noExternal: ["@material/material-color-utilities"],
  banner: {
    js: '"use client";',
  },
  onSuccess: async () => {
    emitTreeShakeableIcons();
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
