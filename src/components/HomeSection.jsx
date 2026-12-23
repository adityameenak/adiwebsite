import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';

/** One home-page section: title and optional link in a narrow left column, content on the right. */
export default function HomeSection({ id, title, link, children }) {
  const ref = useReveal({ threshold: 0 });
  return (
    <section ref={ref} id={id} className="home-section">
      <div className="frame">
        <div className="home-section__grid" data-reveal>
          <header className="home-section__head">
            <h2 className="home-section__title">{title}</h2>
            {link && <Link to={link.to} className="section-link">{link.label} <span aria-hidden="true">→</span></Link>}
          </header>
          <div>{children}</div>
        </div>
      </div>
    </section>
  );
}
