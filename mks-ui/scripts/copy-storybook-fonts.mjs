// Copies the brand font that mks_webapp declares in src/styles/globals.css into
// .storybook/fonts so Storybook can show the real typography. The font is never
// committed or published: .storybook/fonts is git-ignored and outside the package files.
// Usage: npm run storybook:fonts -- [path-to-mks_webapp]
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const webapp = resolve(process.argv[2] ?? join(root, "../../mks_webapp"));
const FONTS = ["BRIDigitalText-Regular.ttf"];
const target = join(root, ".storybook/fonts");
mkdirSync(target, { recursive: true });
for (const file of FONTS) {
  const source = join(webapp, "public/fonts", file);
  if (!existsSync(source)) {
    console.error(`storybook:fonts: ${source} not found. Pass the mks_webapp path as an argument.`);
    process.exit(1);
  }
  copyFileSync(source, join(target, file));
  console.log(`storybook:fonts: copied ${file}`);
}
