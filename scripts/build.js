import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { cards } from "../cards.js";
import { parseFen } from "../fen.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "dist");
const files = ["index.html", "styles.css", "app.js", "cards.js", "fen.js"];

for (const card of cards) parseFen(card.fen);
await mkdir(output, { recursive: true });
for (const file of files) {
  const contents = await readFile(resolve(root, file));
  await writeFile(resolve(output, file), contents);
}
console.log(`Built offline trainer in dist/ (${cards.length} cards).`);
