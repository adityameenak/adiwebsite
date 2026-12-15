import './illustrations.css';

/*
 * One small schematic per project, in the same line-art language as the
 * experience diagrams (they share the .dg classes). Each is complete at rest
 * and acts out its project's idea while the entry is hovered or focused.
 * Drawings only, no data.
 */

/** Dots travelling along a path. */
const Flow = ({ d, className = '' }) => <path className={`flow ${className}`} d={d} />;

/** Night on the Moon: the buried bank's iron rusts and sends power to the base. */
function Lunar() {
  const grains = [[20, 53], [28, 53], [36, 53], [24, 60], [32, 60], [40, 60]];
  return (
    <>
      <path className="acc" d="M82 8a8 8 0 1 0 6 12 7 7 0 0 1-6-12Z" />
      <path className="ln" d="M2 42h10c3-10 37-10 46 0h36" />
      <path className="f-soft" d="M12 42c3-10 37-10 46 0Z" />
      <path className="ln" d="M66 49h3M80 53h5M73 63h3" />
      <rect className="f-surf" x="13" y="47" width="34" height="19" rx="3" />
      {grains.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <circle className="ln" cx={x} cy={y} r="2.6" />
          <circle className="f-acc hov grain" cx={x} cy={y} r="2.6" style={{ transitionDelay: `${i * 0.16}s` }} />
        </g>
      ))}
      <path className="ink" d="M68 42v-4a10 10 0 0 1 20 0v4" />
      <rect className="f-surf" x="75" y="35" width="6" height="7" rx="1" />
      <rect className="f-acc hov late" x="75" y="35" width="6" height="7" rx="1" />
      <path className="ln" d="M47 56h16V42h5" />
      <Flow d="M47 56h16V42h5" />
    </>
  );
}

/** Cell 1 overheats; the barrier beside it switches off and the neighbors stay cool. */
function Barrier() {
  return (
    <>
      {[8, 38, 68].map((x) => (
        <g key={x}>
          <rect className="f-surf" x={x} y="20" width="20" height="40" rx="3" />
          <path className="ink" d={`M${x + 7} 17h6`} />
        </g>
      ))}
      <rect className="f-acc hov hot" x="8" y="20" width="20" height="40" rx="3" />
      <g className="hov hot">
        <path className="acc" d="M13 11c-2-3 2-4 0-7M22 11c-2-3 2-4 0-7" />
      </g>
      {[31, 61].map((x) => <rect key={x} className="f-soft acc" x={x} y="20" width="4" height="40" rx="1.5" />)}
      <rect className="f-ink hov shut" x="31" y="20" width="4" height="40" rx="1.5" />
      <Flow className="seep" d="M28 30h2M28 40h2M28 50h2" />
      <path className="ln" d="M8 66h80" />
      <path className="ln dash" d="M18 66v-6M48 66v-6M78 66v-6" />
    </>
  );
}

/** One student query lights up its path through universities to matching labs. */
function Network() {
  const school = (x, y) => (
    <g transform={`translate(${x} ${y})`}>
      <path className="f-surf" d="M0 6 9 0l9 6Z" />
      <path className="ln" d="M3 8v8M9 8v8M15 8v8M0 18h18" />
    </g>
  );
  const flask = (x, y, delay) => (
    <g transform={`translate(${x} ${y})`}>
      <path className="f-soft hov late" style={{ transitionDelay: delay }} d="M4 9h8l3 6q1 2-1 2H2q-2 0-1-2Z" />
      <path className="ink" d="M5 0h6M6 0v6L1 15q-1 2 1 2h12q2 0 1-2L10 6V0" />
    </g>
  );
  const edges = ['M15 36 32 17', 'M15 36 32 55', 'M50 17 72 12', 'M50 55 72 58', 'M50 17 50 55'];
  return (
    <>
      {edges.map((d) => <path key={d} className="ln" d={d} />)}
      {['M15 36 32 17M50 17 72 12', 'M15 36 32 55M50 55 72 58'].map((d, i) => (
        <path key={d} className="acc hov wire" style={{ transitionDelay: `${i * 0.25}s` }} d={d} />
      ))}
      <Flow d="M15 36 32 17M50 17 72 12" />
      <Flow d="M15 36 32 55M50 55 72 58" />
      <circle className="f-soft acc" cx="10" cy="36" r="7" />
      <path className="acc" d="m15 41 5 5" />
      {school(32, 8)}
      {school(32, 46)}
      {flask(73, 3, '.5s')}
      {flask(73, 49, '.75s')}
    </>
  );
}

/** A real cell beside its twin, an equivalent circuit carrying the same current. */
function Twin() {
  const loop = 'M46 24h4l2-4 4 8 4-8 4 8 2-4h8v-8h14v16H74v-8M88 24h4v30H46';
  return (
    <>
      <path className="ink" d="M18 11h8v5h-8z" />
      <rect className="f-surf" x="8" y="16" width="28" height="46" rx="5" />
      <rect className="f-soft charge" x="11" y="19" width="22" height="40" rx="3" />
      <path className="ln" d="M14 27h16M14 35h16M14 43h16M14 51h16" />
      <path className="ln dash" d="M36 24h10M36 54h10" />
      {/* R0, then R1 in parallel with C1 */}
      <path className="ink" d="M46 24h4l2-4 4 8 4-8 4 8 2-4h8M68 24v-9h4M84 15h4v9M68 24v9h7M81 33h7v-9M88 24h4v30H46" />
      <rect className="f-surf" x="72" y="11" width="12" height="8" rx="1.5" />
      <path className="acc" d="M75 27v12M81 27v12" />
      <Flow d={loop} />
    </>
  );
}

/** A scan passes over a resume and the lines that prove a requirement light up. */
function Resume() {
  return (
    <>
      <path className="f-surf" d="M14 6h38l12 12v48H14Z" />
      <path className="ln" d="M52 6v12h12" />
      <path className="ink" d="M21 17h20" />
      {[[27, 'hit', 0.2], [36, '', 0], [45, 'hit', 0.55], [54, '', 0]].map(([y, hit, delay]) => (
        <g key={y}>
          {hit && <rect className="f-soft mark" x="19" y={y - 4} width="40" height="8" rx="2" style={{ transitionDelay: `${delay}s` }} />}
          <path className="ln" d={`M22 ${y}h${hit ? 34 : 26}`} />
          {hit && <path className="acc mark" d={`M22 ${y}h34`} style={{ transitionDelay: `${delay}s` }} />}
        </g>
      ))}
      <path className="acc hov scan" d="M9 14h60" />
      {[27, 45].map((y, i) => (
        <g key={y}>
          <circle className="f-surf" cx="80" cy={y} r="6.5" />
          <path className="acc hov late" style={{ transitionDelay: `${0.4 + i * 0.35}s` }} d={`m77 ${y}l2.5 2.5 4-5`} />
          <path className="ln dash" d={`M59 ${y}h14`} />
        </g>
      ))}
    </>
  );
}

/** A Combine agility drill: the runner brakes into each cut and accelerates out. */
function Drill() {
  const route = 'M12 58 L42 20 Q48 13 52 22 L60 46 Q64 55 70 48 L86 22';
  const cone = (x, y) => (
    <g key={`${x}-${y}`}>
      <path className="f-soft acc" d={`M${x - 4} ${y}l4-9 4 9Z`} />
      <path className="ink" d={`M${x - 6} ${y}h12`} />
    </g>
  );
  return (
    <>
      <path className="ln" d="M4 66h88M16 66v-3M32 66v-3M48 66v-3M64 66v-3M80 66v-3" />
      <path className="ln dash" d={route} />
      {cone(48, 12)}
      {cone(63, 62)}
      {cone(24, 62)}
      <circle className="f-surf" cx="12" cy="58" r="3.5" />
      <path className="acc hov wire" d="M60 46 Q64 55 70 48 L86 22" />
      <path className="runner" d={route} pathLength="100" />
    </>
  );
}

/** A process flow diagram: feed moves through, and the weak unit gets picked out. */
function Process() {
  return (
    <>
      <path className="ln" d="M4 44h8M28 44h12M62 40h10V23h6M62 52h16M20 32V16h31v10" />
      <rect className="f-surf" x="12" y="32" width="16" height="26" rx="6" />
      <rect className="f-surf" x="40" y="26" width="22" height="38" rx="9" />
      <rect className="f-soft acc hov late" x="40" y="26" width="22" height="38" rx="9" />
      <path className="ink" d="M51 21v32M45 50l12 6M57 50l-12 6M46 21h10" />
      <rect className="f-surf" x="78" y="14" width="12" height="18" rx="4" />
      <rect className="f-surf" x="78" y="44" width="12" height="18" rx="4" />
      <Flow d="M4 44h8M28 44h12M62 40h10V23h6M62 52h16" />
      <circle className="f-surf" cx="66" cy="13" r="7" />
      <path className="acc hov late" d="m62.5 13 2.5 2.5 4.5-5" />
    </>
  );
}

/** Sunlight lands on the panel and the house it feeds lights up. */
function Solar() {
  return (
    <>
      <circle className="f-soft acc" cx="18" cy="16" r="7" />
      <path className="acc rays" d="M18 3v3M18 26v3M5 16h3M28 16h3M9 7l2 2M25 23l2 2M27 7l-2 2M9 25l2-2" />
      <Flow d="M26 24 36 36M32 19 46 33M21 28 27 40" />
      <path className="f-surf" d="M22 40h34l-8 22H14Z" />
      <path className="ln" d="M19 47h34M17 55h34M33 40l-8 22M45 40l-8 22" />
      <path className="ink" d="M31 62v6M22 68h18" />
      <path className="ln" d="M51 56h13" />
      <Flow d="M51 56h13" />
      <path className="f-surf" d="M64 68V44l13-11 13 11v24Z" />
      <rect className="ln" x="71" y="50" width="12" height="10" rx="1.5" />
      <rect className="f-acc hov late" x="71" y="50" width="12" height="10" rx="1.5" />
    </>
  );
}

const ART = {
  'lunar-regolith-battery': Lunar,
  'switchable-thermal-barriers': Barrier,
  'stem-research-finder': Network,
  celltwin: Twin,
  'refraction-ai': Resume,
  'nfl-pass-rush': Drill,
  sustainapath: Process,
  solariq: Solar,
};

export default function Illustration({ slug }) {
  const Art = ART[slug];
  if (!Art) return null;
  return (
    <svg className={`dg ill ill--${slug}`} viewBox="0 0 96 72" width="104" height="78" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}
