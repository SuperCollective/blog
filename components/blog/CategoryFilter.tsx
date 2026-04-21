'use client';

import { useState } from 'react';

const categories = [
  'All',
  'Engineering',
  'Product',
  'Case Study',
  'Architecture',
  'Tutorial',
];

/**
 * Ported from marketing. Visual-only; doesn't actually filter posts yet.
 * Real filter wiring is deferred — v1 treats this as a visual affordance.
 */
export function CategoryFilter() {
  const [active, setActive] = useState('All');

  return (
    <div className="flex flex-wrap gap-2 justify-center mt-8">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            active === cat
              ? 'bg-accent text-accent-ink'
              : 'bg-cream-2 text-text-dim hover:bg-cream-3 hover:text-text-body'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
