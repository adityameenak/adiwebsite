import { personalInfo, about } from '../data/content';

export default function HeroChapter() {
  return (
    <section id="home" className="hero">
      <div className="frame hero__grid">
        <div className="hero__text">
          <p className="hero__meta">Chemical Engineering · Texas A&amp;M · Class of 2028</p>
          <h1 className="hero__name">
            <span>Aditya</span> <span>Meenakshisundaram</span>
          </h1>
          <p className="hero__lede">
            Hi, I&rsquo;m Adi. I&rsquo;m a chemical engineering honors student fascinated by how materials are made,
            why they behave the way they do, and how far we can push them.
          </p>
          <p className="hero__body">
            I split my time between the lab and the computer: baking liquid polymers into conductive silicon carbide,
            simulating how a failing battery cell sets off its neighbors, and turning fab data into tools for lithography
            engineers. I also care about how deep tech leaves the lab and becomes a company.
          </p>

          <p className="hero__links">
            <a className="ulink" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
            <a className="ulink" href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="ulink" href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="ulink" href={`mailto:${personalInfo.email}`}>Email</a>
          </p>
        </div>

        <figure className="hero__photo">
          <img
            src="/images/profile-portrait.jpg"
            srcSet="/images/profile-portrait-520.jpg 520w, /images/profile-portrait.jpg 780w"
            sizes="(max-width: 860px) 220px, 300px"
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
