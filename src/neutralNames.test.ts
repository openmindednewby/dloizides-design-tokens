import { existsSync, readdirSync, readFileSync, statSync } from 'fs';
import { join } from 'path';

const PACKAGE_ROOT = join(__dirname, '..');
const SCANNED_TREES = ['src', 'dist'];
const SCANNED_FILES = ['README.md', 'CHANGELOG.md', 'package.json'];
const REVERSED_WORDS = ['divoorp', 'lma', 'gernif', 'ebucnoom'];
const BRAND_WORDS = REVERSED_WORDS.map((word) => word.split('').reverse().join(''));
const BRAND_PATTERN = new RegExp(BRAND_WORDS.map((word) => `(?<!y)${word}`).join('|'), 'i');

function filesUnder(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesUnder(path) : [path];
  });
}

function scannedFiles(): string[] {
  const trees = SCANNED_TREES.flatMap((tree) => filesUnder(join(PACKAGE_ROOT, tree)));
  return [...trees, ...SCANNED_FILES.map((file) => join(PACKAGE_ROOT, file))];
}

describe('package text', () => {
  it('with every source, test, doc and built file read, names no client brand', () => {
    const files = scannedFiles();

    const offenders = files.filter((file) => BRAND_PATTERN.test(readFileSync(file, 'utf8')));

    expect(offenders.map((file) => file.slice(PACKAGE_ROOT.length + 1))).toEqual([]);
  });
});
