import { cp, mkdir } from "node:fs/promises";
import { join } from "node:path";

const output = join(process.cwd(), "out");
const root = process.cwd();
await mkdir(root, { recursive: true });
await cp(output, root, { recursive: true, force: true });
console.log("Static GitHub Pages files copied to the repository root.");
