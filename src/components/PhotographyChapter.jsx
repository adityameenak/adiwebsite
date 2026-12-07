import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';

// Strip-sized copies (1040px tall, about 2x the sharpest screens need at the
// strip's height), made from the camera originals where we have them. The
// originals stay out of the repo. width/height are the files' real pixel sizes.
const PHOTOS = [
  { src: 'hallstatt.jpg', w: 1570, h: 1040, alt: 'Hallstatt’s church spires and boathouses across the lake, under forested mountains' },
  { src: 'sensoji-night.jpg', w: 360, h: 542, alt: 'Senso-ji’s five-storey pagoda lit orange at night in Asakusa, Tokyo' },
  { src: 'prague-embankment.jpg', w: 1570, h: 1040, alt: 'A row of pastel Art Nouveau buildings and spires along a tree-lined embankment in Prague' },
  { src: 'fushimi-inari.jpg', w: 1570, h: 1040, alt: 'A tunnel of orange torii gates inscribed in black at Fushimi Inari, Kyoto' },
  { src: 'tokyo-neon.jpg', w: 1570, h: 1040, alt: 'A Tokyo street at night, crowded with glowing signs in Japanese' },
  { src: 'istanbul-blue-mosque.jpg', w: 689, h: 1040, alt: 'The domes and a minaret of the Blue Mosque in Istanbul behind autumn trees' },
  { src: 'beach-sunset.jpg', w: 1570, h: 1040, alt: 'The sun setting over the sea, its reflection running up the wet sand' },
  { src: 'cappadocia-chimneys.jpg', w: 1570, h: 1040, alt: 'Rock formations in Cappadocia lit gold at dusk, with snow on the ground' },
  { src: 'vienna-stephansplatz.jpg', w: 1736, h: 1040, alt: 'A green-domed old building between glass towers at Stephansplatz, Vienna' },
  { src: 'shrine-barrels.jpg', w: 689, h: 1040, alt: 'A wall of decorated sake barrels beside a path at a shrine in Japan' },
  { src: 'santorini.jpg', w: 542, h: 360, alt: 'White houses and blue domes stacked on the cliffs of Santorini' },
  { src: 'istanbul-bosphorus.jpg', w: 1570, h: 1040, alt: 'Gulls and a Turkish flag over the Istanbul waterfront at sunset, with a ferry in the foreground' },
  { src: 'lakeside-pavilion.jpg', w: 689, h: 1040, alt: 'A Japanese pavilion reflected in a still pond, with green hills behind' },
  { src: 'cappadocia-valley.jpg', w: 1570, h: 1040, alt: 'A stream through a snowy, tree-lined canyon in Cappadocia' },
  { src: 'vienna-st-stephens.jpg', w: 1570, h: 1040, alt: 'The Gothic spires and arches of St. Stephen’s Cathedral in Vienna at dusk' },
  { src: 'sensoji-day.jpg', w: 360, h: 542, alt: 'Senso-ji’s five-storey pagoda under an overcast sky in Tokyo' },
  { src: 'beach-dusk.jpg', w: 1570, h: 1040, alt: 'Waves rolling onto a beach under an orange and blue sky after sunset' },
  { src: 'cafe-at-night.jpg', w: 542, h: 360, alt: 'A corner café at night with fairy lights on its balcony and a glowing blue sign' },
];

function Strip({ hidden, load }) {
  return (
    <ul className="photo-strip__set" aria-hidden={hidden || undefined}>
      {PHOTOS.map((p) => (
        <li key={p.src}>
          <img
            src={load ? `/images/photography/${p.src}` : undefined}
            width={p.w}
            height={p.h}
            alt={hidden ? '' : p.alt}
            decoding="async"
            draggable="false"
          />
        </li>
      ))}
    </ul>
  );
}

// Native lazy loading misses photos that are off to the side of the clipped,
// moving strip, so they would pop in blank. Instead the whole strip loads once
// the section comes within a screen or so of the viewport.
function useNearViewport() {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setNear(true); return undefined; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); io.disconnect(); }
    }, { rootMargin: '1000px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, near];
}

export default function PhotographyChapter() {
  const ref = useReveal();
  const [stripRef, near] = useNearViewport();

  return (
    <section ref={ref} id="photography" className="section">
      <div className="frame">
        <header className="section-head" data-reveal>
          <h2 className="section-title">Photography</h2>
          <p className="section-desc">A few frames from my travels.</p>
        </header>
      </div>

      {/* The set is drawn twice so the loop is seamless; the copy is hidden from screen readers. */}
      <div ref={stripRef} className="photo-strip" data-reveal style={{ '--i': 1 }}>
        <div className="photo-strip__track">
          <Strip load={near} />
          <Strip hidden load={near} />
        </div>
      </div>
    </section>
  );
}
