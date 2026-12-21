// Checks every brochure in data/brochures.js against the files in public/:
// the PDF exists, is a PDF, matches pdfBytes (so the size shown on the site is accurate),
// and every cover, social image, page, HD page and thumbnail exists.
// Run with `npm run verify:brochures` after replacing a brochure PDF or its images.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { brochureList } from '../data/brochures.js';

const PUBLIC = join(import.meta.dirname, '..', 'public');
const errors = [];
for (const b of brochureList) {
  const pdf = join(PUBLIC, b.pdf);
  if (!existsSync(pdf)) errors.push(`${b.id}: missing ${b.pdf}`);
  else {
    const size = statSync(pdf).size;
    if (readFileSync(pdf).subarray(0, 5).toString() !== '%PDF-') errors.push(`${b.id}: ${b.pdf} is not a PDF`);
    if (size !== b.pdfBytes) errors.push(`${b.id}: pdfBytes is ${b.pdfBytes} but the file is ${size} bytes; update data/brochures.js`);
  }
  const files = [b.cover, b.ogImage, ...b.pages.flatMap((p) => [p.image, p.hd, p.thumb])];
  for (const f of files) if (!existsSync(join(PUBLIC, f))) errors.push(`${b.id}: missing ${f}`);
  console.log(`${b.id}: ${b.pages.length} pages, PDF ${b.pdfSizeLabel}, ${files.length} images checked`);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('All brochure assets present and PDF sizes match.');
