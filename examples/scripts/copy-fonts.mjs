import {copyFileSync, mkdirSync} from "node:fs";
mkdirSync("public", {recursive: true});
for (const [pkg, short, weights] of [["inter", "i", [400, 500, 600, 700]], ["jetbrains-mono", "m", [400, 700]]])
  for (const w of weights)
    copyFileSync(`node_modules/@fontsource/${pkg}/files/${pkg}-latin-${w}-normal.woff2`, `public/${short}${w}.woff2`);
