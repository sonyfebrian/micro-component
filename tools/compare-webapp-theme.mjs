// Builds the mks_webapp MUI theme from its own source files and compares it with
// createMksTheme() from the built package (mks-ui/dist). Also compares the Tailwind brand
// colors with mksBrandColors. Reports every difference.
// Usage: node compare-webapp-theme.mjs [path-to-mks_webapp]
// Requires `npm run build` in mks-ui first. esbuild comes from mks-ui's node_modules.
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const libraryRoot = resolve(here, "../mks-ui");
const webappRoot = resolve(process.argv[2] ?? resolve(here, "../../mks_webapp"));
const themeDir = join(webappRoot, "src/utils/theme");
const requireFromLibrary = createRequire(join(libraryRoot, "package.json"));
const { build } = requireFromLibrary("esbuild");

// Same assembly as BuildTheme() in Theme.jsx for the default store state
// (activeMode light, activeTheme BLUE_THEME, ltr, borderRadius 7), without redux and locales.
const entry = `
import _ from "lodash";
import { createTheme } from "@mui/material/styles";
import components from "./Components";
import typography from "./Typography";
import { shadows } from "./Shadows";
import { LightThemeColors } from "./LightThemeColors";
import { baselightTheme } from "./DefaultColors";
const themeSelect = LightThemeColors.find((t) => t.name === "BLUE_THEME");
const baseMode = { palette: { mode: "light" }, shape: { borderRadius: 7 }, shadows, typography };
const theme = createTheme(_.merge({}, baseMode, baselightTheme, themeSelect, { direction: "ltr" }));
theme.components = components(theme);
export { theme };
`;

const workDir = mkdtempSync(join(tmpdir(), "mks-theme-compare-"));
const bundle = join(workDir, "webapp-theme.cjs");
try {
  await build({
    stdin: { contents: entry, resolveDir: themeDir, loader: "js" },
    outfile: bundle,
    bundle: true,
    platform: "node",
    format: "cjs",
    loader: { ".js": "jsx", ".jsx": "jsx" },
    logLevel: "error",
  });
  const { theme: webappTheme } = createRequire(import.meta.url)(bundle);
  const { createMksTheme, mksBrandColors } = await import(pathToFileURL(join(libraryRoot, "dist/index.js")).href);
  const packageTheme = createMksTheme();

  const pick = (theme) => JSON.parse(JSON.stringify({
    direction: theme.direction,
    palette: theme.palette,
    typography: theme.typography,
    shape: theme.shape,
    shadows: theme.shadows,
    components: theme.components,
  }));
  const webapp = pick(webappTheme);
  const mine = pick(packageTheme);

  // Differences that are intended. Each entry is reported, not hidden.
  const intended = [];
  const drop = (reason, path, value) => intended.push(`${path}: ${reason}`) && value;
  delete webapp.palette.purple && drop("unused palette key", "palette.purple");
  const components = webapp.components;
  for (const name of ["MuiGridItem", "MuiTimelineConnector"]) {
    delete components[name];
    drop("not a MUI core component", `components.${name}`);
  }
  delete components.MuiAlert;
  drop("MUI 9 only reads root, filled, outlined and standard keys, so every key here is dead", "components.MuiAlert");
  const buttonOverrides = components.MuiButton.styleOverrides;
  for (const key of Object.keys(buttonOverrides)) {
    if (!["root", "text"].includes(key)) {
      delete buttonOverrides[key];
      drop("MUI 9 no longer reads color-variant keys for MuiButton", `components.MuiButton.styleOverrides.${key}`);
    }
  }
  const baseline = components.MuiCssBaseline.styleOverrides;
  const keptSelectors = ["*", "html", "a", "body", "#root", "hr", ".border-none", "pre", ".MuiBox-root", ".MuiCardHeader-action", ".MuiAlert-root .MuiAlert-icon", ".cursor-pointer"];
  for (const selector of Object.keys(baseline)) {
    if (!keptSelectors.includes(selector)) {
      delete baseline[selector];
      drop("app-specific global rule, not shipped", `components.MuiCssBaseline.styleOverrides[${JSON.stringify(selector)}]`);
    }
  }

  const differences = [];
  const walk = (a, b, path) => {
    if (a === b) return;
    const bothObjects = a && b && typeof a === "object" && typeof b === "object";
    if (!bothObjects) {
      differences.push(`${path}: webapp=${JSON.stringify(a)} package=${JSON.stringify(b)}`);
      return;
    }
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (!(key in a)) differences.push(`${path}.${key}: only in package`);
      else if (!(key in b)) differences.push(`${path}.${key}: only in webapp`);
      else walk(a[key], b[key], `${path}.${key}`);
    }
  };
  walk(webapp, mine, "theme");

  // Brand colors: tailwind.config.js of the webapp against mksBrandColors.
  const tailwindColors = createRequire(import.meta.url)(join(webappRoot, "tailwind.config.js")).theme.extend.colors;
  walk(JSON.parse(JSON.stringify(tailwindColors)), JSON.parse(JSON.stringify(mksBrandColors)), "brandColors");

  console.log(`Intended differences (${intended.length}):`);
  for (const line of intended) console.log(`  - ${line}`);
  if (differences.length > 0) {
    console.error(`\nUNEXPECTED differences (${differences.length}):`);
    for (const line of differences) console.error(`  ! ${line}`);
    process.exitCode = 1;
  } else {
    console.log("\nOK: createMksTheme() equals the mks_webapp theme apart from the intended differences above.");
  }
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
