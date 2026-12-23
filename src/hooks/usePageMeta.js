import { useEffect } from 'react';

// Same as the defaults in index.html.
const DEFAULT = {
  title: 'Aditya Meenakshisundaram | Chemical Engineering Student at Texas A&M',
  description: 'Honors Chemical Engineering student at Texas A&M working on battery safety and advanced materials. Samsung Semiconductor Fellow.',
};

function apply({ title, description }) {
  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', description);
}

/** Sets the tab title and description while a page is open. */
export function usePageMeta(title, description) {
  useEffect(() => {
    if (!title) return undefined;
    apply({ title: `${title} | Aditya Meenakshisundaram`, description: description || DEFAULT.description });
    return () => apply(DEFAULT);
  }, [title, description]);
}
