import SparseHeader from '../components/SparseHeader';
import FooterContact from '../components/FooterContact';
import { personalInfo } from '../data/content';

const CONTACT_LINKS = [
  { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { label: 'LinkedIn', value: 'linkedin.com/in/adityameenakshi', href: personalInfo.linkedin, external: true },
  { label: 'GitHub', value: 'github.com/adityameenak', href: personalInfo.github, external: true },
];

function ContactSection() {
  return (
    <section id="contact" className="section section--page">
      <div className="frame contact-grid">
        <div>
          <h1 className="section-title" style={{ marginBottom: '12px' }}>Get in touch</h1>
          <p className="hero__lede" style={{ marginTop: 0, marginBottom: '32px' }}>
            Reach out for research opportunities, collaborations, or just to connect.
          </p>

          <ul className="contact-links">
            {CONTACT_LINKS.map(({ label, value, href, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <span className="contact-links__label">{label}</span>
                  <span className="contact-links__value">{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <figure className="contact-photo">
          <img
            src="/images/istanbul.jpg"
            alt="Adi holding a camera in Taksim Square, Istanbul, with Taksim Mosque behind him"
            width="768"
            height="1024"
            loading="lazy"
            decoding="async"
          />
          <figcaption>Taksim Square · Istanbul</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <div className="site">
      <SparseHeader />
      <main>
        <ContactSection />
      </main>
      <FooterContact />
    </div>
  );
}
