import { Suspense, lazy, useState } from 'react';

// Walkthroughs load on first open, so their data stays out of the main bundle.
const WALKTHROUGHS = {
  battery: lazy(() => import('../walkthrough/BatteryWalkthrough')),
  researchFinder: lazy(() => import('../walkthrough/ResearchFinderWalkthrough')),
};

export default function WalkthroughButton({ id, title, className = 'btn btn--line btn--sm' }) {
  const [open, setOpen] = useState(false);
  const Player = WALKTHROUGHS[id];
  if (!Player) return null;

  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" aria-label={`Watch how it works: ${title}`} onClick={() => setOpen(true)}>
        <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4l14 8-14 8z" /></svg>
        Watch how it works
      </button>
      {open && (
        <Suspense fallback={null}>
          <Player onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
