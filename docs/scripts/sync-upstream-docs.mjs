import fs from "node:fs";
import path from "node:path";

const UPSTREAM_DOCS = "D:/Dev/Projects/miuix/docs";
const OUT_FILE = "D:/Dev/Projects/miuix-web/docs/src/data/generatedDocs.ts";

const GUIDE_SIDEBAR = [
  {
    text: "Introduction",
    items: [{ text: "Getting Started", route: "guide/getting-started" }],
  },
  {
    text: "Advanced",
    items: [
      { text: "Theme System", route: "guide/theme" },
      { text: "Color System", route: "guide/colors" },
      { text: "Text Styles", route: "guide/textstyles" },
      { text: "Icon System", route: "guide/icons" },
      { text: "Utility Functions", route: "guide/utils" },
      { text: "Navigation Support", route: "guide/miuix-nav" },
      { text: "Window & Title Bar", route: "guide/miuix-window" },
      { text: "Blur Effects", route: "guide/blur" },
      { text: "Material", route: "guide/material" },
      { text: "Glass Surfaces", route: "guide/glass" },
      { text: "Squircle Shapes", route: "guide/squircle" },
      { text: "Platform Support", route: "guide/multiplatform" },
      { text: "Best Practices", route: "guide/best-practices" },
    ],
  },
];

const COMPONENTS_SIDEBAR = [
  {
    text: "Components",
    items: [{ text: "Overview", route: "components" }],
  },
  {
    text: "Basic Components",
    items: [
      { text: "Overview", route: "components/basic" },
      { text: "Scaffold", route: "components/basic/scaffold" },
      { text: "Surface", route: "components/basic/surface" },
      { text: "TopAppBar", route: "components/basic/topappbar" },
      { text: "NavigationBar", route: "components/basic/navigationbar" },
      { text: "NavigationRail", route: "components/basic/navigationrail" },
      { text: "TabRow", route: "components/basic/tabrow" },
      { text: "BreadcrumbBar", route: "components/basic/breadcrumbbar" },
      { text: "Card", route: "components/basic/card" },
      { text: "BasicComponent", route: "components/basic/basiccomponent" },
      { text: "Button", route: "components/basic/button" },
      { text: "IconButton", route: "components/basic/iconbutton" },
      { text: "Text", route: "components/basic/text" },
      { text: "SmallTitle", route: "components/basic/smalltitle" },
      { text: "TextField", route: "components/basic/textfield" },
      { text: "Switch", route: "components/basic/switch" },
      { text: "Checkbox", route: "components/basic/checkbox" },
      { text: "RadioButton", route: "components/basic/radiobutton" },
      { text: "Slider", route: "components/basic/slider" },
      { text: "NumberPicker", route: "components/basic/numberpicker" },
      { text: "ProgressIndicator", route: "components/basic/progressindicator" },
      { text: "Snackbar", route: "components/basic/snackbar" },
      { text: "Tooltip", route: "components/basic/tooltip" },
      { text: "Badge", route: "components/basic/badge" },
      { text: "Icon", route: "components/basic/icon" },
      { text: "FloatingActionButton", route: "components/basic/floatingactionbutton" },
      { text: "FloatingToolbar", route: "components/basic/floatingtoolbar" },
      { text: "Divider", route: "components/basic/divider" },
      { text: "PullToRefresh", route: "components/basic/pulltorefresh" },
      { text: "SearchBar", route: "components/basic/searchbar" },
      { text: "ColorPalette", route: "components/basic/colorpalette" },
      { text: "ColorPicker", route: "components/basic/colorpicker" },
      { text: "OverlayListPopup", route: "components/basic/overlaylistpopup" },
      { text: "OverlayCascadingListPopup", route: "components/basic/overlaycascadinglistpopup" },
      { text: "OverlayBottomSheet", route: "components/basic/overlaybottomsheet" },
      { text: "OverlayDialog", route: "components/basic/overlaydialog" },
      { text: "WindowListPopup", route: "components/basic/windowlistpopup" },
      { text: "WindowCascadingListPopup", route: "components/basic/windowcascadinglistpopup" },
      { text: "WindowBottomSheet", route: "components/basic/windowbottomsheet" },
      { text: "WindowDialog", route: "components/basic/windowdialog" },
    ],
  },
  {
    text: "Extended Components",
    items: [
      { text: "Overview", route: "components/extended" },
      { text: "ArrowPreference", route: "components/extended/arrowpreference" },
      { text: "SwitchPreference", route: "components/extended/switchpreference" },
      { text: "CheckboxPreference", route: "components/extended/checkboxpreference" },
      { text: "RadioButtonPreference", route: "components/extended/radiobuttonpreference" },
      { text: "SliderPreference", route: "components/extended/sliderpreference" },
      { text: "RangeSliderPreference", route: "components/extended/rangesliderpreference" },
      { text: "OverlayDropdownPreference", route: "components/extended/overlaydropdownpreference" },
      { text: "OverlaySpinnerPreference", route: "components/extended/overlayspinnerpreference" },
      { text: "OverlayDropdownMenu", route: "components/extended/overlaydropdownmenu" },
      { text: "OverlayIconDropdownMenu", route: "components/extended/overlayicondropdownmenu" },
      { text: "OverlayIconCascadingDropdownMenu", route: "components/extended/overlayiconcascadingdropdownmenu" },
      { text: "WindowDropdownPreference", route: "components/extended/windowdropdownpreference" },
      { text: "WindowSpinnerPreference", route: "components/extended/windowspinnerpreference" },
      { text: "WindowDropdownMenu", route: "components/extended/windowdropdownmenu" },
      { text: "WindowIconDropdownMenu", route: "components/extended/windowicondropdownmenu" },
      { text: "WindowIconCascadingDropdownMenu", route: "components/extended/windowiconcascadingdropdownmenu" },
    ],
  },
  {
    text: "Glass Components",
    items: [
      { text: "Overview", route: "components/glass" },
      { text: "GlassIconButton", route: "components/glass/glassiconbutton" },
      { text: "GlassFloatingActionButton", route: "components/glass/glassfloatingactionbutton" },
      { text: "GlassFloatingToolbar", route: "components/glass/glassfloatingtoolbar" },
      { text: "GlassTextField", route: "components/glass/glasstextfield" },
      { text: "GlassTopAppBar", route: "components/glass/glasstopappbar" },
      { text: "GlassNavigationBar", route: "components/glass/glassnavigationbar" },
      { text: "GlassNavigationRail", route: "components/glass/glassnavigationrail" },
      { text: "GlassSearchOverlay", route: "components/glass/glasssearchoverlay" },
      { text: "GlassTabRow", route: "components/glass/glasstabrow" },
      { text: "GlassTransformPopup", route: "components/glass/glasstransformpopup" },
      { text: "GlassPopup", route: "components/glass/glasspopup" },
      { text: "GlassSecondaryPopup", route: "components/glass/glasssecondarypopup" },
      { text: "GlassDropdownPopup", route: "components/glass/glassdropdownpopup" },
      { text: "GlassDropdownPreference", route: "components/glass/glassdropdownpreference" },
      { text: "GlassDialog", route: "components/glass/glassdialog" },
      { text: "GlassBottomSheet", route: "components/glass/glassbottomsheet" },
      { text: "GlassCard", route: "components/glass/glasscard" },
    ],
  },
];

function stripFrontmatter(md) {
  let title = "";
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (m) {
    const tm = m[1].match(/^title:\s*(.+)$/m);
    if (tm) title = tm[1].trim().replace(/^["']|["']$/g, "");
    md = md.slice(m[0].length);
  }
  return { title, body: md };
}

function convertKotlinCodeBlock(code) {
  const lines = code.split(/\r?\n/);
  const nonEmpty = lines.filter((l) => l.trim().length > 0);
  // Pure import block -> emit clean TSX imports from miuix-web / miuix-web/icons
  if (nonEmpty.length > 0 && nonEmpty.every((l) => l.trim().startsWith("import "))) {
    const core = new Set();
    const icons = new Set();
    for (const l of nonEmpty) {
      const m = l.trim().match(/^import\s+([\w.]+)$/);
      if (!m) continue;
      const parts = m[1].split(".");
      const sym = parts[parts.length - 1];
      if (sym === "*" || sym === "MiuixIcons") continue;
      if (m[1].includes(".icon.")) icons.add(sym);
      else core.add(sym);
    }
    const out = [];
    if (core.size > 0) {
      out.push(`import { ${Array.from(core).join(", ")} } from "miuix-web";`);
    }
    if (icons.size > 0) {
      out.push(`import { ${Array.from(icons).join(", ")} } from "miuix-web/icons";`);
    }
    return { lang: "tsx", code: out.join("\n") || `import {} from "miuix-web";` };
  }

  // Convert common Kotlin/Compose idioms to readable TSX equivalents
  let out = code
    .replace(/\/\/ \[!code \+\+\]/g, "")
    .replace(/top\.yukonga\.miuix\.kmp\.[\w.]+\./g, "")
    .replace(/implementation\("top\.yukonga\.miuix\.kmp:([\w-]+)[^"]*"\)/g, 'npm install miuix-web // $1')
    .replace(/Modifier\.fillMaxWidth\(\)/g, 'className="w-full"')
    .replace(/Modifier\.fillMaxSize\(\)/g, 'className="h-full w-full"')
    .replace(/Color\.Unspecified/g, "undefined")
    .replace(/Color\.Transparent/g, '"transparent"')
    .replace(/Color\.Red\.copy\(alpha = ([\d.]+)f\)/g, '"rgba(255, 0, 0, $1)"')
    .replace(/MiuixIcons\.Symbol\.(\w+)\.toImageVector\(\)/g, "$1")
    .replace(/MiuixIcons\.Symbol\.(\w+)/g, "$1")
    .replace(/MiuixIcons\.(\w+)/g, "$1")
    .replace(/PaddingValues\(horizontal\s*=\s*(\d+)\.dp,\s*vertical\s*=\s*(\d+)\.dp\)/g, '"$2px $1px"')
    .replace(/PaddingValues\((\d+)\.dp\)/g, '"$1px"')
    .replace(/(\d+(?:\.\d+)?)f\b/g, "$1")
    .replace(/(\d+(?:\.\d+)?)\.dp\b/g, "$1")
    .replace(/(\d+(?:\.\d+)?)\.sp\b/g, "$1")
    .replace(/remember\s*\{\s*mutableStateOf\(([^)]*)\)\s*\}/g, "useState($1)")
    .replace(/remember\s*\{\s*mutableFloatStateOf\(([^)]*)\)\s*\}/g, "useState($1)")
    .replace(/remember\s*\{\s*mutableIntStateOf\(([^)]*)\)\s*\}/g, "useState($1)")
    .replace(/var\s+(\w+)\s+by\s+useState\(([^)]*)\)/g, "const [$1, set" + "$1" + "] = useState($2)")
    .replace(/set([a-z])/g, (m, ch) => "set" + ch.toUpperCase())
    .replace(/\btrue\b/g, "true")
    .replace(/\bfalse\b/g, "false")
    .replace(/\bnull\b/g, "null")
    .replace(/\bBoolean\b/g, "boolean")
    .replace(/\bString\b/g, "string")
    .replace(/\bFloat\b/g, "number")
    .replace(/\bInt\b/g, "number")
    .replace(/\bUnit\b/g, "void");

  return { lang: "tsx", code: out };
}

function transformMarkdown(route, rawMd) {
  const { title: fmTitle, body: rawBody } = stripFrontmatter(rawMd);
  let body = rawBody;

  // Replace iframe demo embeds with clean ::: demo <id> ::: markers
  body = body.replace(
    /<div[^>]*>\s*<iframe[^>]*src="[^"]*\?id=([^"&]+)[^"]*"[^>]*><\/iframe>\s*<\/div>/gi,
    (_m, id) => `\n::: demo ${id} :::\n`,
  );

  // Special handling for getting-started.md: preserve upstream intro/module table wording, swap Gradle -> npm/TSX
  if (route === "guide/getting-started") {
    body = body
      .replace(
        /### Gradle \(Kotlin DSL\)[\s\S]*?## Basic Usage/,
        `### npm / pnpm / yarn

1. Install \`miuix-web\` from npm:

\`\`\`bash
npm install miuix-web
\`\`\`

2. Import the compiled Tailwind CSS v4 stylesheet once in your app entry:

\`\`\`css
@import "tailwindcss";
@import "miuix-web/styles.css";
\`\`\`

3. Modules from upstream Miuix are unified into one tree-shakeable package:

| Module              | Description                                                |
| ------------------- | ---------------------------------------------------------- |
| \`miuix-ui\`          | Core UI component library (\`miuix-web\`)                   |
| \`miuix-preference\`  | Preference components library, depends on \`miuix-ui\`       |
| \`miuix-icons-symbol\` | Built-in variable symbol icon library (\`miuix-web/icons\`) |
| \`miuix-material\`    | Render primitives and material definitions                 |
| \`miuix-blur\`        | Blur effect library                                        |
| \`miuix-squircle\`    | Squircle shapes library                                    |
| \`miuix-glass\`       | Glass surfaces and components library                      |
| \`miuix-nav\`         | Navigation library                                         |
| \`miuix-window\`      | Desktop window & caption bar styling library               |

## Basic Usage`,
      )
      .replace(
        /### Applying the Miuix Theme[\s\S]*?### Using the Miuix Scaffold/,
        `### Applying the Miuix Theme

\`\`\`tsx
import "miuix-web/styles.css";
import { MiuixTheme, SquircleProvider } from "miuix-web";

export function AppTheme({ children }: { children: React.ReactNode }) {
  // Available modes: "system" | "light" | "dark" | "MonetSystem" | "MonetLight" | "MonetDark"
  return (
    <MiuixTheme defaultMode="system">
      <SquircleProvider enabled>{children}</SquircleProvider>
    </MiuixTheme>
  );
}
\`\`\`

### Using the Miuix Scaffold`,
      )
      .replace(
        /```kotlin\r?\nScaffold\([\s\S]*?```/,
        `\`\`\`tsx
import { Scaffold } from "miuix-web";

<Scaffold
  topBar={/* TopBar */}
  bottomBar={/* BottomBar */}
  floatingActionButton={/* FloatingActionButton */}
  floatingToolbar={/* FloatingToolbar */}
>
  {/* Content... */}
</Scaffold>
\`\`\``,
      )
      .replace(
        /## API Documentation[\s\S]*$/,
        `## API Documentation

- Browse the [Components](./components) overview for interactive previews, usage snippets, and props tables for every ported component.`,
      );
  } else {
    // Convert fenced ```kotlin blocks to ```tsx
    body = body.replace(/```kotlin\r?\n([\s\S]*?)```/g, (_m, code) => {
      const converted = convertKotlinCodeBlock(code.trimEnd());
      return `\`\`\`${converted.lang}\n${converted.code}\n\`\`\``;
    });
    // Rewrite gradle blocks to bash
    body = body.replace(/```gradle\r?\n([\s\S]*?)```/g, (_m, code) => {
      return `\`\`\`bash\n${code.trimEnd()}\n\`\`\``;
    });
  }

  // Strip VitePress target="_blank" attributes
  body = body.replace(/\{target="_blank"\}/g, "");

  // Ensure component pages missing upstream iframes still get an interactive miuix-web preview
  const FALLBACK_DEMOS = {
    "components/basic/pulltorefresh": "pullToRefresh",
    "components/extended/sliderpreference": "sliderPreference",
    "components/extended/rangesliderpreference": "rangeSliderPreference",
  };
  if (FALLBACK_DEMOS[route] && !body.includes("::: demo ")) {
    const marker = `\n::: demo ${FALLBACK_DEMOS[route]} :::\n\n`;
    if (body.includes("## Import")) {
      body = body.replace("## Import", `${marker}## Import`);
    } else {
      body = `${body}\n${marker}`;
    }
  }

  // Extract H1 title if not in frontmatter
  const h1Match = body.match(/^#\s+(.+)$/m);
  const title = fmTitle || (h1Match ? h1Match[1].trim() : path.basename(route));

  // Extract short summary (first non-empty, non-heading, non-callout line)
  let summary = "";
  for (const line of body.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#") || t.startsWith(":::") || t.startsWith("|") || t.startsWith("```") || t.startsWith("- ")) {
      continue;
    }
    summary = t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[`*]/g, "").slice(0, 180);
    break;
  }

  return { route, title, summary, markdown: body.trim() };
}

function collectRoutes() {
  const seen = new Set();
  const routes = [];
  for (const group of [...GUIDE_SIDEBAR, ...COMPONENTS_SIDEBAR]) {
    for (const item of group.items) {
      if (!seen.has(item.route)) {
        seen.add(item.route);
        routes.push(item.route);
      }
    }
  }
  return routes;
}

const allDocs = {};
let demoIds = new Set();

for (const route of collectRoutes()) {
  let filePath = path.join(UPSTREAM_DOCS, `${route}.md`);
  if (!fs.existsSync(filePath)) {
    filePath = path.join(UPSTREAM_DOCS, route, "index.md");
  }
  if (!fs.existsSync(filePath)) {
    console.warn(`SKIPPED missing upstream doc: ${route}`);
    continue;
  }
  const raw = fs.readFileSync(filePath, "utf8");
  const doc = transformMarkdown(route, raw);
  allDocs[route] = doc;
  for (const m of doc.markdown.matchAll(/::: demo ([^\s:]+) :::/g)) {
    demoIds.add(m[1]);
  }
}

const output = `// Auto-generated by docs/scripts/sync-upstream-docs.mjs from D:\\Dev\\Projects\\miuix\\docs
// Re-run: node docs/scripts/sync-upstream-docs.mjs

export interface SidebarItem {
  text: string;
  route: string;
}

export interface SidebarGroup {
  text: string;
  items: SidebarItem[];
}

export interface GeneratedDoc {
  route: string;
  title: string;
  summary: string;
  markdown: string;
}

export const GUIDE_SIDEBAR: SidebarGroup[] = ${JSON.stringify(GUIDE_SIDEBAR, null, 2)};

export const COMPONENTS_SIDEBAR: SidebarGroup[] = ${JSON.stringify(COMPONENTS_SIDEBAR, null, 2)};

export const ALL_DOCS: Record<string, GeneratedDoc> = ${JSON.stringify(allDocs, null, 2)};
`;

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, output, "utf8");
console.log(`Generated ${Object.keys(allDocs).length} docs -> ${OUT_FILE}`);
console.log(`Unique demo IDs (${demoIds.size}): ${Array.from(demoIds).sort().join(", ")}`);
