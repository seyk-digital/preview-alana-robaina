import { cpSync, existsSync, mkdirSync, rmSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)));
const source = join(root, "public");
const output = join(root, "dist");
const required = ["index.html", "07-chamada-final.mp4", "hero-poster.svg", "robots.txt", "favicon.svg"];

for (const file of required) {
  const path = join(source, file);
  if (!existsSync(path) || !statSync(path).isFile()) {
    throw new Error("Arquivo obrigatório ausente: public/" + file);
  }
}

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
cpSync(source, output, { recursive: true });
console.log("Build estático pronto em " + output);
