'use client';

import { useState, useSyncExternalStore } from 'react';

const subscribe = () => () => {};

export function CookieConsentBanner() {
  const [dismissed, setDismissed] = useState(false);
  const needsConsent = useSyncExternalStore(
    subscribe,
    () => !localStorage.getItem('vs_consent'),
    () => false
  );

  if (!needsConsent || dismissed) return null;

  const accept = (choice: 'accepted' | 'essential') => {
    localStorage.setItem('vs_consent', choice);
    setDismissed(true);
  };

  return (
    <div className="fixed bottom-16 left-4 right-4 z-50 mx-auto max-w-xl rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xl md:bottom-6 md:left-6 md:right-auto">
      <p className="text-xs leading-relaxed text-[#475569]">
        We use essential cookies and analytics to understand international buyer enquiries and
        improve site performance.
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => accept('accepted')}
          className="rounded-lg bg-[#0072BC] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#005B96]"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => accept('essential')}
          className="rounded-lg border border-[#E2E8F0] px-3.5 py-1.5 text-xs font-medium text-[#475569] hover:bg-[#F8FAFC]"
        >
          Essential Only
        </button>
      </div>
    </div>
  );
}
