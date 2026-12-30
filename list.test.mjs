import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { name } = createRequire(import.meta.url)('./package.json');
const domains = createRequire(import.meta.url)(name);

test('the package loads by name as a list', () => assert.ok(Array.isArray(domains) && domains.length > 0));

test('every entry is one lowercase domain', () => {
  const domain = /^([\p{Ll}\p{Lo}\d_]([\p{Ll}\p{Lo}\d_-]*[\p{Ll}\p{Lo}\d])?\.)+(\p{Ll}{2,}|xn--[a-z\d-]+)$/u;
  assert.deepEqual(domains.filter((entry) => !domain.test(entry)), []);
});

test('entries are unique and sorted', () => assert.deepEqual(domains, [...new Set(domains)].sort()));
