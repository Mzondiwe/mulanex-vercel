import { useEffect, useState } from 'react';
import { DEFAULT_FLAGS, loadFlags, saveFlags } from '../lib/flags';

export default function Settings() {
  const [flags, setFlags] = useState(DEFAULT_FLAGS);

  useEffect(() => {
    setFlags(loadFlags());
  }, []);

  function toggle(key) {
    const next = { ...flags, [key]: !flags[key] };
    setFlags(next);
    saveFlags(next);
  }

  return (
    <section className="panel">
      <h2 className="h2">Settings — Feature Switches</h2>
      <p className="subtle">These switches are <strong>on by default</strong> and saved to your browser for demo/testing.</p>
      <ul className="list" style={{listStyle:'none', paddingLeft:0}}>
        {Object.keys(DEFAULT_FLAGS).map(k => (
          <li key={k} className="kv" style={{marginBottom:8}}>
            <input type="checkbox" checked={!!flags[k]} onChange={()=>toggle(k)} />
            <span style={{textTransform:'capitalize'}}>{k.replace(/_/g,' ').toLowerCase()}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
