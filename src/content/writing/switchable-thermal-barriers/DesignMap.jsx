import { useState } from 'react';
import sim from '../../../data/batteryRunaway.json';
import './design-map.css';

const { thicknessMm, kOff, contained } = sim.map;
const LIMIT = 32; // hot-state conductance at the boundary, W/m²·K

const W = 420;
const H = 330;
const PLOT = { left: 52, right: 410, top: 12, bottom: 282 };
const logK = (k) => Math.log10(k / kOff[0]) / Math.log10(kOff[kOff.length - 1] / kOff[0]);
const x = (mm) => PLOT.left + 10 + ((mm - thicknessMm[0]) / (thicknessMm[thicknessMm.length - 1] - thicknessMm[0])) * (PLOT.right - PLOT.left - 20);
const y = (k) => PLOT.bottom - 10 - logK(k) * (PLOT.bottom - PLOT.top - 20);

const nearest = (values, position, target) => values.reduce(
  (best, v, i) => (Math.abs(position(v) - target) < Math.abs(position(values[best]) - target) ? i : best), 0,
);

/** The 361 simulated barrier designs, one dot each, with a readout for the selected design. */
export default function DesignMap() {
  // Starts next to the report's default design: 2 mm, 0.05 W/m·K.
  const [col, setCol] = useState(6);
  const [row, setRow] = useState(4);

  const pick = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    setCol(nearest(thicknessMm, x, ((e.clientX - box.left) / box.width) * W));
    setRow(nearest(kOff, y, ((e.clientY - box.top) / box.height) * H));
  };

  const mm = thicknessMm[col];
  const k = kOff[row];
  const safe = contained[row][col] === 1;
  const line = [kOff[0] / LIMIT * 1000, 5].map((t) => `${x(t)},${y((LIMIT * t) / 1000)}`).join(' ');

  return (
    <div className="dmap">
      <svg viewBox={`0 0 ${W} ${H}`} className="dmap__plot" role="img" aria-label="Map of 361 barrier designs. Thick, poorly conducting barriers contain the failure; thin, conductive ones do not." onPointerMove={pick} onPointerDown={pick}>
        {[0.02, 0.1, 1].map((v) => <text key={v} x={PLOT.left - 8} y={y(v) + 4} textAnchor="end">{v}</text>)}
        {[1, 2, 3, 4, 5].map((v) => <text key={v} x={x(v)} y={PLOT.bottom + 16} textAnchor="middle">{v}</text>)}
        <text x={(PLOT.left + PLOT.right) / 2} y={PLOT.bottom + 38} textAnchor="middle">Barrier thickness L (mm)</text>
        <text transform={`translate(12 ${(PLOT.top + PLOT.bottom) / 2}) rotate(-90)`} textAnchor="middle">Hot-state k (W/m·K)</text>
        <path className="dmap__axis" d={`M${PLOT.left} ${PLOT.top}V${PLOT.bottom}H${PLOT.right}`} />
        {kOff.map((kv, r) => thicknessMm.map((t, c) => (
          <circle key={`${r}-${c}`} className={contained[r][c] ? 'is-safe' : 'is-lost'} cx={x(t)} cy={y(kv)} r="4" />
        )))}
        <polyline className="dmap__line" points={line} />
        <circle className="dmap__pick" cx={x(mm)} cy={y(k)} r="8.5" />
      </svg>

      <div className="dmap__side">
        <label>
          <span>Thickness <b>{mm.toFixed(2)} mm</b></span>
          <input type="range" min="0" max={thicknessMm.length - 1} value={col} aria-valuetext={`${mm} millimeters`} onChange={(e) => setCol(Number(e.target.value))} />
        </label>
        <label>
          <span>Hot-state conductivity <b>{k.toFixed(3)} W/m·K</b></span>
          <input type="range" min="0" max={kOff.length - 1} value={row} aria-valuetext={`${k} watts per meter kelvin`} onChange={(e) => setRow(Number(e.target.value))} />
        </label>
        <output className="dmap__out">
          <span>Conductance <b>{Math.round((k / mm) * 1000)} W/m²·K</b></span>
          <span className={`dmap__result${safe ? ' is-safe' : ''}`}>{safe ? 'Contained: 1 of 5 cells lost' : 'Spreads: 5 of 5 cells lost'}</span>
        </output>
        <ul className="dmap__key">
          <li><i className="is-safe" />Contained</li>
          <li><i />Spreads</li>
        </ul>
      </div>
    </div>
  );
}
