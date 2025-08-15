import { useState } from 'react';
import { ious as seed } from '../lib/data';

export default function IOUs() {
  const [items, setItems] = useState(seed);
  const [form, setForm] = useState({from:'', to:'', amount:'', due:''});

  function add() {
    if (!form.from || !form.to || !form.amount || !form.due) return;
    const next = { id: String(Date.now()), ...form, amount: Number(form.amount), status:'pending' };
    setItems([next, ...items]);
    setForm({from:'', to:'', amount:'', due:''});
  }

  return (
    <div className="grid3" style={{gridTemplateColumns:'1fr 1fr'}}>
      <section className="panel">
        <h2 className="h2">Create IOU</h2>
        <div className="formRow">
          <input className="input" placeholder="From" value={form.from} onChange={e=>setForm({...form, from:e.target.value})} />
          <input className="input" placeholder="To" value={form.to} onChange={e=>setForm({...form, to:e.target.value})} />
        </div>
        <div className="formRow" style={{marginTop:8}}>
          <input className="input" placeholder="Amount (ZMW)" value={form.amount} onChange={e=>setForm({...form, amount:e.target.value})} />
          <input className="input" placeholder="YYYY-MM-DD" value={form.due} onChange={e=>setForm({...form, due:e.target.value})} />
        </div>
        <button className="btn" style={{marginTop:12}} onClick={add}>Send IOU (demo)</button>
        <div className="subtle small" style={{marginTop:10}}>Recipient receives SMS/WhatsApp in production.</div>
      </section>
      <section className="panel">
        <h2 className="h2">Your IOUs</h2>
        <ul className="list">
          {items.map(i => (
            <li key={i.id}>
              <div style={{display:'flex', justifyContent:'space-between', gap:10}}>
                <div>
                  <strong>{i.from}</strong> → <strong>{i.to}</strong> • {i.amount} ZMW
                  <div className="small subtle">Due {i.due}</div>
                </div>
                <span className="kpill">{i.status}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
