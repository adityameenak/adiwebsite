import { personalInfo, about } from '../data/content';

export default function HeroChapter() {
  return (
    <section id="home" className="hero">
      <div className="frame hero__grid">
        <div className="hero__text">
          <h1 className="hero__name">
            <span>Aditya</span> <span>Meenakshisundaram</span>
          </h1>
          <p className="hero__lede">
            Hey! I&rsquo;m Adi, a chemical engineering student at Texas A&amp;M. I&rsquo;m interested in computational
            materials science, scientific machine learning, and battery systems.
          </p>

          <p className="hero__links">
            <a className="ulink" href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="ulink" href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="ulink" href={`mailto:${personalInfo.email}`}>Email</a>
          </p>
        </div>

        <figure className="hero__photo">
          <img
            src="/images/profile-portrait.jpg"
            srcSet="/images/profile-portrait-520.jpg 520w, /images/profile-portrait.jpg 780w"
            sizes="(max-width: 860px) 148px, 240px"
            width="780"
            height="975"
            alt="Adi in a grey suit and navy tie, standing by a canal lined with trees"
            fetchpriority="high"
            decoding="async"
          />
        </figure>
      </div>

      <div className="frame">
        <div className="now">
          <h2 className="now__title">Now</h2>
          <ul className="now__list">
            {about.currently.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
