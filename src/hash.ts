/**
 * Original djb2 variant, with only one output change: lowercase base-36.
 * This is the source of truth for the npm package.
 */
export const MASK = 0xFFFFFFFFFFFFFFFFn;
export const CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789';
export const BASE = 36n;
export const LENGTH = 12;

export function toBytes(input: string): Uint8Array {
  return new TextEncoder().encode(input);
}

export function customHash(input: string | Uint8Array): bigint {
  const bytes = typeof input === 'string' ? toBytes(input) : input;
  let hash = 5381n;

  for (const byte of bytes) {
    hash = (hash * 33n + BigInt(byte)) & MASK;
  }

  return hash;
}

/** Generate the fixed 12-character lowercase `a-z0-9` token. */
export function generateHash(input: string | Uint8Array): string {
  let hash = customHash(input);
  let result = '';

  /* Preserve the original little-endian base-36 output order. */
  for (let i = 0; i < LENGTH; i++) {
    result += CHARS[Number(hash % BASE)];
    hash /= BASE;
  }

  return result;
}

export default generateHash;
export { generateHash as hash };
