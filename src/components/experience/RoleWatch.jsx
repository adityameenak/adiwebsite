import { Suspense, lazy, useState } from 'react';

// Loaded on first open, so the player stays out of the page bundles.
const ExperienceWalkthrough = lazy(() => import('../walkthrough/ExperienceWalkthrough'));

export const PLAY_ICON = (
  <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4l14 8-14 8z" /></svg>
);

/** A role's "Watch how it works" control and the player it opens. */
export default function RoleWatch({ job }) {
  const [open, setOpen] = useState(false);
  if (!job.walkthrough) return null;
  return (
    <>
      <button type="button" className="watch" aria-haspopup="dialog" aria-label={`Watch how it works: ${job.role}`} onClick={() => setOpen(true)}>
        {PLAY_ICON} Watch how it works
      </button>
      {open && (
        <Suspense fallback={null}>
          <ExperienceWalkthrough walkthrough={job.walkthrough} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
