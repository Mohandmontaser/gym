import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const exerciseFile = path.join(rootDir, 'src/app/data/exercises.data.ts');
let code = fs.readFileSync(exerciseFile, 'utf8');

// Replace any image: '/assets/...' with image: '/images/exercises/${id}/0.jpg'
code = code.replace(/id:\s*'([a-z0-9-]+)'[\s\S]*?image:\s*'[^']+'/g, (match, id) => {
  return match.replace(/image:\s*'[^']+'/, `image: '/images/exercises/${id}/0.jpg'`);
});

fs.writeFileSync(exerciseFile, code);
console.log('Successfully updated exercise images to /images/exercises/<id>/0.jpg');
