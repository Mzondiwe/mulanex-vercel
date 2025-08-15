import { passports } from '../lib/flags';

export default function Passports() {
  return (
    <section className="panel">
      <h2 className="h2">Passports</h2>
      <ul className="list">
        {passports.map((p, idx) => (
          <li key={idx}><strong>{p.level}</strong>: {p.requirements} — {p.perks}</li>
        ))}
      </ul>
    </section>
  );
}
