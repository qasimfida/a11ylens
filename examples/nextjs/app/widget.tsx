'use client';
import { useState } from 'react';
import { A11yLensWidget } from '@widgets/a11ylens/react';
/** A client boundary owns browser effects; unmounting releases the singleton. */
export default function Widget() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <button onClick={() => setEnabled(!enabled)}>
        {enabled ? 'Unmount widget' : 'Mount widget'}
      </button>
      {enabled && <A11yLensWidget persist={false} />}
    </>
  );
}
