// BTC Tomorrow call writer (v2) — assembles the 9 Dec 2026 BTC call from labelled
// parts and writes it to /output/entry.txt, verifying the result by read-back.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIRECTION = "Tomorrow BTC grinds higher from $47,500 toward $49,500";
const CATALYST =
  "as short-covering after the 5 December capitulation low near $40,800 keeps buyers pressing through today's $48,767 high";
const INVALIDATION = "The call is dead on a daily close below $46,000.";

function buildCall(): string {
  return `${DIRECTION} ${CATALYST}. ${INVALIDATION}`;
}

function validateCall(text: string): void {
  if (text.length < 1 || text.length > 400) {
    throw new Error(`gate failed: call is ${text.length} chars, must be 1-400`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: call is only whitespace");
  }
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(`gate failed: call has ${sentences.length} sentences, must be 1-2`);
  }
}

function writeCall(outDir: string, text: string): string {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  if (existsSync(target)) {
    rmSync(target);
  }
  writeFileSync(target, text, "utf8");
  return target;
}

function verifyWritten(target: string, expected: string): void {
  const back = readFileSync(target, "utf8");
  if (back !== expected) {
    throw new Error("read-back mismatch: entry.txt does not match the call");
  }
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const call = buildCall();
  validateCall(call);
  const target = writeCall(outDir, call);
  verifyWritten(target, call);
}

main();
