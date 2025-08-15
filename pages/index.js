import { ious, wallet, feed } from '../lib/data';

export default function Home() {
  return (
    <div>
      <h1 className="h1">MulaNEX</h1>
      <div className="grid3">
        <section className="panel">
          <h2 className="h2">Recent IOUs</h2>
          <ul className="list">
            {ious.map(i => (
              <li key={i.id}>{i.from} → {i.to} • {i.amount} • due {i.due} • <span className="kpill">{i.status}</span></li>
            ))}
          </ul>
          <a className="btn" href="/ious" style={{display:'inline-block', marginTop:12}}>Open IOUs</a>
        </section>
        <section className="panel">
          <h2 className="h2">Rewards Wallet <span className="kpill">{wallet.xp} XP</span></h2>
          <ul className="list">
            {wallet.history.map(h => (
              <li key={h.id}>{h.text} — {h.delta} • {h.date}</li>
            ))}
          </ul>
          <a className="btn" href="/wallet" style={{display:'inline-block', marginTop:12}}>View Wallet</a>
        </section>
        <section className="panel">
          <h2 className="h2">Quick Links</h2>
          <div className="grid3" style={{gridTemplateColumns:'repeat(2,minmax(120px,1fr))'}}>
            {['Missions','Passports','BNPL','LoanLink','Merchants','Feed'].map(k => (
              <a key={k} href={`/${k.toLowerCase()}`} className="tab" style={{textAlign:'center', fontWeight:700}}>{k}</a>
            ))}
          </div>
          <div className="subtle small" style={{marginTop:10}}>
            {feed[0]?.text}
          </div>
        </section>
      </div>
    </div>
  );
}
