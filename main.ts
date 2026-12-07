// Writes one quantum-themed comedy line about superposition and deadlines.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "I both submitted and missed the deadline until the judge opened the box, at which point I was already in superposition with the reject pile.");
