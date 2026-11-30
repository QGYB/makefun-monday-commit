import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Write exactly one commit-message sentence with no trailing newline.
const message = "fix: restore prod after Monday morning's cost-saving job found the cheapest number of servers was zero.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), message, 'utf8');
