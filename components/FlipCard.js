'use client';

import { useState } from 'react';

// 3D flip card: hover (fine pointers), tap (touch) or keyboard focus turns it around.
// The front is one button; the back can hold its own controls.
export default function FlipCard({ className = '', label, front, back }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className={`flip ${className} ${flipped ? 'is-flipped' : ''}`}
      onMouseLeave={() => setFlipped(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFlipped(false);
      }}
    >
      <div className="flip__inner">
        <button
          type="button"
          className="flip__face flip__front"
          aria-pressed={flipped}
          aria-label={label}
          onClick={() => setFlipped((f) => !f)}
        >
          {front}
        </button>
        <div
          className="flip__face flip__back"
          onClick={(e) => {
            if (!e.target.closest('button, a')) setFlipped(false);
          }}
        >
          {back}
        </div>
      </div>
    </div>
  );
}
