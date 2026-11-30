import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const exercisesDir = path.join(rootDir, 'public/images/exercises');
const recipesDir = path.join(rootDir, 'public/images/recipes');

// 1. Get exercise mapping
const imageMapFile = path.join(rootDir, 'src/app/data/image-map.ts');
let imageMap = {};

try {
  const fileContent = fs.readFileSync(imageMapFile, 'utf8');
  const jsonMatch = fileContent.match(/export const EXERCISE_IMAGE_MAP: Record<string, ExerciseImageMapping> = ({[\s\S]*?});/);
  if (jsonMatch) {
    const fn = new Function(`return ${jsonMatch[1]};`);
    imageMap = fn();
  }
} catch (e) {
  console.error('Failed to parse image-map.ts:', e.message);
  process.exit(1);
}

const recipeIds = [
  'classic-shake',
  'oats-banana-shake',
  'chocolate-peanut-butter-shake',
  'protein-pancakes',
  'greek-yogurt-protein-bowl',
  'protein-ice-cream'
];

function isValidImageFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return { ok: false, error: 'File does not exist' };
  }
  const stats = fs.statSync(filePath);
  if (stats.size === 0) {
    return { ok: false, error: 'File is empty (0 bytes)' };
  }
  if (stats.size < 50) {
    return { ok: false, error: `File is suspiciously small (${stats.size} bytes)` };
  }

  const fd = fs.openSync(filePath, 'r');
  const buffer = Buffer.alloc(16);
  fs.readSync(fd, buffer, 0, 16, 0);
  fs.closeSync(fd);

  // Check JPEG magic numbers: FF D8 FF
  const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  // Check PNG: 89 50 4E 47
  const isPng = buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
  // Check SVG
  const headStr = buffer.toString('utf8');
  const isSvg = headStr.includes('<svg') || headStr.includes('<?xml');

  if (!isJpeg && !isPng && !isSvg) {
    return { ok: false, error: `Invalid image header (bytes: ${buffer.slice(0, 4).toString('hex')})` };
  }

  return { ok: true, size: stats.size, type: isJpeg ? 'JPEG' : isPng ? 'PNG' : 'SVG' };
}

let errors = [];
let checkedCount = 0;

console.log('--- Checking Exercise Images ---');
const exerciseKeys = Object.keys(imageMap);
if (exerciseKeys.length === 0) {
  console.error('ERROR: No exercises found in imageMap!');
  process.exit(1);
}

for (const id of exerciseKeys) {
  for (const imgIdx of [0, 1]) {
    const filePath = path.join(exercisesDir, id, `${imgIdx}.jpg`);
    const res = isValidImageFile(filePath);
    if (!res.ok) {
      errors.push(`Exercise [${id}/${imgIdx}.jpg]: ${res.error} at ${filePath}`);
    } else {
      checkedCount++;
    }
  }
}

console.log(`Checked ${exerciseKeys.length * 2} exercise image positions.`);

console.log('--- Checking Recipe Images ---');
for (const recipeId of recipeIds) {
  const filePath = path.join(recipesDir, `${recipeId}.jpg`);
  const res = isValidImageFile(filePath);
  if (!res.ok) {
    errors.push(`Recipe [${recipeId}.jpg]: ${res.error} at ${filePath}`);
  } else {
    checkedCount++;
  }
}

console.log(`Checked ${recipeIds.length} recipe images.`);

if (errors.length > 0) {
  console.error(`\n❌ IMAGE VERIFICATION FAILED (${errors.length} errors):`);
  errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
} else {
  console.log(`\n✅ ALL ${checkedCount} IMAGES VERIFIED SUCCESSFULLY!`);
  console.log('Every exercise has valid 0.jpg and 1.jpg files, and all recipes have valid photos.');
  process.exit(0);
}
