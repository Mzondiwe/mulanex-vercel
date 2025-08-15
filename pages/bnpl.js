import { bnplDeals } from '../lib/data';

export default function BNPL() {
  return (
    <section className="panel">
      <h2 className="h2">BNPL Deals</h2>
      <ul className="list">
        {bnplDeals.map((d, idx) => (
          <li key={idx}>{d.merchant}: {d.item} — <strong>{d.price}</strong> (APR {d.apr})</li>
        ))}
      </ul>
    </section>
  );
}
