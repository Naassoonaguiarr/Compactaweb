import fs from 'node:fs/promises';
import path from 'node:path';

const outputDir = path.join(process.cwd(), 'output');

await fs.rm(outputDir, { recursive: true, force: true });
await fs.mkdir(outputDir, { recursive: true });

console.log('Pasta output limpa.');
