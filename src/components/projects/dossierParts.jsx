// Small pieces used inside the project sheets' evidence notes.

export const Eq = ({ children, label }) => (
  <p className="dos-eq"><span>{children}</span>{label && <small>{label}</small>}</p>
);

export const Table = ({ caption, head, rows }) => (
  <table className="dos-table">
    <caption>{caption}</caption>
    <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>
      {rows.map(([first, ...rest]) => (
        <tr key={first}><th scope="row">{first}</th>{rest.map((c, i) => <td key={i}>{c}</td>)}</tr>
      ))}
    </tbody>
  </table>
);
