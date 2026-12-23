/** Markdown tables: wide ones scroll inside their own box instead of widening the page. */
export default function ScrollTable(props) {
  return <div className="table-scroll" tabIndex={0} role="group" aria-label="Table"><table {...props} /></div>;
}
