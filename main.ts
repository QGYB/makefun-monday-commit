import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Write exactly one commit-message sentence with no trailing newline.
const message = 'fix: prod broke Monday morning because my cleanup job drops any table unused for 48 hours and it turns out our customers have weekends';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), message, 'utf8');
