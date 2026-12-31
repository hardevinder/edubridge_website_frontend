#!/usr/bin/env node
// Runs before every `npm run build`. Fixes a Next.js fault that leaves images stuck.
// Next reads the original image through a stand-in request that shares the visitor's connection. If the
// visitor leaves during the first resize, the read never ends and that image stops loading for everyone
// until the server restarts. Without the shared connection the read always finishes.
// Seen in Next 15.5.25 and 15.5.31. After a Next upgrade, check whether this is still needed.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const file = createRequire(import.meta.url).resolve('next/dist/server/image-optimizer.js');
const BEFORE = 'socket: _req.socket,';
const AFTER = 'socket: undefined, // patched by scripts/patch-next-images.mjs';
const code = readFileSync(file, 'utf8');

if (code.includes(AFTER)) console.log('Next.js image fix: already applied.');
else if (code.split(BEFORE).length === 2) {
  writeFileSync(file, code.replace(BEFORE, AFTER));
  console.log('Next.js image fix: applied.');
} else console.warn('WARNING: Next.js image fix not applied, because this Next.js version differs. See scripts/patch-next-images.mjs.');
