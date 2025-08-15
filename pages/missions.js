import { missions } from '../lib/flags';

export default function Missions() {
  return (
    <section className="panel">
      <h2 className="h2">Missions</h2>
      <ul className="list">
        {missions.map(m => (
          <li key={m.id}>{m.title} — <strong>{m.reward}</strong> <span className="subtle">({m.status})</span></li>
        ))}
      </ul>
    </section>
  );
}
