/** "Austin, TX • May 2026 – Aug 2026" → place and dates. */
export function splitPeriod(period = '') {
  const [place, dates] = period.split(' \u2022 ');
  return { place, dates };
}
