'use strict';

/*
 * Original djb2 variant, with only one output change: lowercase base-36.
 * BigInt preserves the C implementation's 64-bit unsigned arithmetic.
 */
const MASK = 0xFFFFFFFFFFFFFFFFn;
const CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789';
const BASE = 36n;
const LENGTH = 12;

function toBytes(input) {
  return new TextEncoder().encode(input);
}

function customHash(input) {
  const bytes = typeof input === 'string' ? toBytes(input) : input;
  let hash = 5381n;

  for (const byte of bytes) {
    hash = (hash * 33n + BigInt(byte)) & MASK;
  }

  return hash;
}

function generateHash(input) {
  let hash = customHash(input);
  let result = '';

  /* Preserve the original little-endian base-36 output order. */
  for (let i = 0; i < LENGTH; i++) {
    result += CHARS[Number(hash % BASE)];
    hash /= BASE;
  }

  return result;
}

module.exports = { generateHash, customHash, toBytes, MASK, CHARS, BASE, LENGTH };
