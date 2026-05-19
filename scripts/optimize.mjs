import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const inputDir = path.join(root, 'input');
const outputDir = path.join(root, 'output');
const supportedExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.tiff']);

function readArg(name, fallback) {
  const found = process.argv.find((arg) => arg.startsWith(`--${name}=`));
  if (!found) return fallback;

  const value = Number(found.split('=').at(1));
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function formatKb(bytes) {
  return `${Math.round(bytes / 1024)}KB`;
}

async function listInputImages() {
  await fs.mkdir(inputDir, { recursive: true });
  await fs.mkdir(outputDir, { recursive: true });

  const entries = await fs.readdir(inputDir, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((fileName) => supportedExtensions.has(path.extname(fileName).toLowerCase()));
}

const width = readArg('width', 1280);
const quality = readArg('quality', 72);
const files = await listInputImages();

if (!files.length) {
  console.log('Nenhuma imagem encontrada. Coloque arquivos em image-optimizer-tool/input.');
  process.exit(0);
}

console.log(`Otimizando ${files.length} imagem(ns) para WebP, largura max ${width}px, qualidade ${quality}.`);

for (const fileName of files) {
  const inputPath = path.join(inputDir, fileName);
  const parsed = path.parse(fileName);
  const outputPath = path.join(outputDir, `${parsed.name}.webp`);
  const metadata = await sharp(inputPath).metadata();

  await sharp(inputPath)
    .rotate()
    .resize({
      width: Math.min(width, metadata.width || width),
      withoutEnlargement: true,
    })
    .webp({
      quality,
      effort: 6,
      smartSubsample: true,
    })
    .toFile(outputPath);

  const [before, after] = await Promise.all([fs.stat(inputPath), fs.stat(outputPath)]);
  const savedPercent = Math.round((1 - after.size / before.size) * 100);

  console.log(`${fileName} -> output/${path.basename(outputPath)} ${formatKb(before.size)} -> ${formatKb(after.size)} (${savedPercent}% menor)`);
}
