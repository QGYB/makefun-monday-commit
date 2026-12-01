import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Write exactly one commit-message sentence with no trailing newline.
const message = "fix: run Monday morning's disaster recovery drill in staging after it supplied its own disaster";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), message, 'utf8');
