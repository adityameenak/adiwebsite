/**
 * Numbered figure for articles. Pass an image (`src`, `alt`) or put a table,
 * an equation or an interactive component inside it.
 * - wide: extend past the text column on larger screens
 * - kind: "Figure" (default) or "Table"; each kind has its own numbering
 */
export default function Figure({ src, alt, width, height, caption, wide = false, kind = 'Figure', children }) {
  return (
    <figure className={`fig fig--${kind.toLowerCase()}${wide ? ' fig--wide' : ''}`}>
      {src && (
        <a className="fig__image" href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${alt}`}>
          <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
        </a>
      )}
      {children}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
