import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const OUTPUT_PATH = path.resolve(process.cwd(), 'public/images/about/valan-our-story.jpg');
const MAX_SIZE = 300 * 1024; // 300 KB
// Use Unsplash forced download which redirects to images.unsplash.com
const SOURCE_URL = 'https://unsplash.com/photos/Zyx1bK9mqmA/download?force=true';

async function fetchImage(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch image: ${res.status} ${res.statusText}`);
  const arrayBuffer = await res.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

async function compressToTarget(buffer) {
  let quality = 82;
  let output = await sharp(buffer)
    .resize({ width: 1400 })
    .jpeg({ quality, progressive: true, mozjpeg: true })
    .toBuffer();

  while (output.length > MAX_SIZE && quality > 55) {
    quality -= 5;
    output = await sharp(buffer)
      .resize({ width: 1200 })
      .jpeg({ quality, progressive: true, mozjpeg: true })
      .toBuffer();
  }

  return { buffer: output, quality };
}

async function main() {
  try {
    console.log('Fetching image from Unsplash...');
    const original = await fetchImage(SOURCE_URL);
    console.log(`Original size: ${(original.length / 1024).toFixed(1)} KB`);

    const { buffer: optimized, quality } = await compressToTarget(original);
    console.log(`Optimized size: ${(optimized.length / 1024).toFixed(1)} KB @ quality ${quality}`);

    if (optimized.length > MAX_SIZE) {
      console.warn('Warning: Could not compress below 300KB; writing best effort.');
    }

    await fs.promises.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
    await fs.promises.writeFile(OUTPUT_PATH, optimized);
    console.log('Saved to:', OUTPUT_PATH);
  } catch (err) {
    console.error('Image optimization failed:', err);
    process.exit(1);
  }
}

main();