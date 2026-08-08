'use client';

import { useState } from 'react';
import { generateHash } from '../hash';

/** Minimal Next.js/React usage example. */
export default function HashInput() {
  const [value, setValue] = useState('');

  return (
    <div>
      <label>
        Input:
        <input value={value} onChange={(event) => setValue(event.target.value)} />
      </label>
      <pre>{generateHash(value)}</pre>
    </div>
  );
}
