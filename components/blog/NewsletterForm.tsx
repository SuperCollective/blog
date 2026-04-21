'use client';

import { FormEvent } from 'react';

/**
 * Ported from marketing. Stub handler — real signup wiring is deferred.
 */
export function NewsletterForm() {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: POST to a newsletter endpoint once chosen.
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 max-w-[480px] mx-auto"
    >
      <input
        type="email"
        placeholder="you@company.com"
        required
        className="flex-1 px-4 py-3 rounded-xl border border-line bg-paper text-text-body placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-glow transition-colors"
      />
      <button type="submit" className="sc-btn-primary whitespace-nowrap">
        Subscribe &rarr;
      </button>
    </form>
  );
}
