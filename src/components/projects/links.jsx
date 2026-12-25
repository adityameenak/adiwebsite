export const OutArrow = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

/** Text link to something off the page: a paper, a repository, a live site. */
export function OutLink({ href, children, className = 'proj-link', arrow = true }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children} {arrow && <OutArrow />}
    </a>
  );
}
