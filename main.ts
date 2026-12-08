// BTC Tomorrow call writer — writes the 9 Dec 2026 BTC call to /output/entry.txt.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Tomorrow BTC grinds higher from $47,500 toward $49,500 as short-covering after the 5 December capitulation low near $40,800 keeps buyers pressing through today's $48,767 high. The call is dead on a daily close below $46,000.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  if (existsSync(target)) {
    rmSync(target);
  }
  writeFileSync(target, CALL, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== CALL) {
    throw new Error("read-back mismatch: entry.txt does not match the call");
  }
  if (back.length < 1 || back.length > 400 || back.trim().length === 0) {
    throw new Error(`gate failed: entry.txt is ${back.length} chars`);
  }
}

main();
