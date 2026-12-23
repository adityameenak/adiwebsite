import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * New pages open at the top, or at the section named in the address. Back and
 * Forward are left to the browser, which restores the earlier position.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  const type = useNavigationType();
  const previous = useRef(null);

  useEffect(() => {
    const firstLoad = previous.current === null;
    const newPage = previous.current !== pathname;
    previous.current = pathname;
    if (type === 'POP' && !firstLoad) return undefined;
    if (!hash) {
      if (newPage && !firstLoad) window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }

    // The target may still be loading (an article's body is a separate chunk).
    const id = decodeURIComponent(hash.slice(1));
    const giveUp = performance.now() + 4000;
    let frame;
    const seek = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'instant' });
      else if (performance.now() < giveUp) frame = requestAnimationFrame(seek);
    };
    seek();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, type]);

  return null;
}
