// adi.ai's mark: the favicon's italic "a" (Newsreader, outlined), with a spark
// in place of the full stop. The ring only shows in dark mode, where the ink
// tile would otherwise sink into the page.
const A_PATH =
  'M27.54 44.66L31.10 33.67L31.45 33.70Q28.78 37.87 26.68 40.54Q24.58 43.21 22.88 44.72Q21.19 46.22 19.74 46.83Q18.29 47.44 16.92 47.44Q15.30 47.44 14.04 46.78Q12.78 46.11 12.05 44.85Q11.33 43.59 11.33 41.79Q11.33 38.63 12.43 35.16Q13.53 31.70 15.44 28.40Q17.36 25.11 19.78 22.43Q22.20 19.75 24.85 18.15Q27.51 16.56 30.12 16.56Q31.83 16.56 33.38 17.59Q34.93 18.62 36.06 20.73L35.80 21.52Q35.08 20.07 34.12 19.52Q33.16 18.96 31.97 18.96Q30.21 18.96 28.28 20.34Q26.35 21.72 24.51 24.01Q22.66 26.30 21.20 29.09Q19.74 31.87 18.85 34.67Q17.97 37.47 17.97 39.90Q17.97 41.64 18.66 42.34Q19.36 43.03 20.55 43.03Q21.33 43.03 22.33 42.60Q23.33 42.16 24.59 41.11Q25.86 40.05 27.41 38.22Q28.96 36.39 30.79 33.61L35.42 20.21L36.50 17.11L42.41 17.11L33.34 44.11L32.67 43.12Q33.57 43.27 34.87 42.73Q36.18 42.19 37.88 40.79Q39.57 39.38 41.63 36.97L41.92 37.18Q38.35 42.89 35.32 45.17Q32.29 47.44 29.92 47.44Q28.38 47.44 27.74 46.69Q27.10 45.93 27.54 44.66Z';

// Four-point spark centred at (49.5, 38.5), radius 9.5.
const SPARK_PATH =
  'M49.5 29Q51.21 36.79 59 38.5Q51.21 40.21 49.5 48Q47.79 40.21 40 38.5Q47.79 36.79 49.5 29Z';

export default function AdiMark({ size = 24, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="#1c1a17" />
      <rect x="1" y="1" width="62" height="62" rx="13" fill="none" stroke="var(--adi-mark-ring, transparent)" strokeWidth="2" />
      <path d={A_PATH} fill="#f5f1e9" />
      <path d={SPARK_PATH} fill="#e3a093" />
    </svg>
  );
}
