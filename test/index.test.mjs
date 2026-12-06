import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';
const { canonicalizeUrl } = mod;

test('edge-ts-url-utm-canonicalizer', () => {
  assert.equal(canonicalizeUrl('https://a.com/p?b=2&utm_source=x&a=1'), 'https://a.com/p?a=1&b=2');
});
