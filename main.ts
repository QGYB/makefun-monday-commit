import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Write exactly one commit-message sentence with no trailing newline.
const message = "fix: exempt service accounts from Monday morning's payroll cleanup after prod was fired for not submitting a timesheet";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), message, 'utf8');
