import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const root = process.cwd();
const args = process.argv.slice(2);
const env = { ...process.env };
const wasmDirectory = join(root, "node_modules", "@next", "swc-wasm-nodejs");

// Use Next's supported WASM fallback on Windows environments where the native SWC addon cannot load.
if (process.platform === "win32" && existsSync(join(wasmDirectory, "wasm.js"))) {
  env.NEXT_TEST_WASM_DIR = wasmDirectory;
}

const nextCli = join(root, "node_modules", "next", "dist", "bin", "next");
const result = spawnSync(process.execPath, [nextCli, ...args], { cwd: root, env, stdio: "inherit" });
if (result.error) throw result.error;
process.exit(result.status ?? 1);
