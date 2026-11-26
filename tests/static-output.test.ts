import { existsSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

// Spec 002 AC-1: the build output is static files only (NFR-WEB-01).
const DIST = join(process.cwd(), 'dist');

const STATIC_EXTENSIONS = new Set([
  '.html', '.css', '.js', '.mjs', '.map', '.json', '.txt', '.xml',
  '.svg', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.ico',
  '.woff', '.woff2',
]);

function listFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? listFiles(path) : [path];
  });
}

describe('build output', () => {
  it('exists', () => {
    expect(existsSync(DIST), 'run the build first').toBe(true);
  });

  it('has the home page', () => {
    expect(existsSync(join(DIST, 'index.html'))).toBe(true);
  });

  it('has at least one stylesheet file', () => {
    expect(listFiles(DIST).some((file) => extname(file) === '.css')).toBe(true);
  });

  it('holds only static file types', () => {
    const notStatic = listFiles(DIST)
      .filter((file) => !STATIC_EXTENSIONS.has(extname(file).toLowerCase()))
      .map((file) => relative(DIST, file));
    expect(notStatic).toEqual([]);
  });
});
