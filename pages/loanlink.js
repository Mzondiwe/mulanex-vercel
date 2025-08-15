export default function LoanLink() {
  return (
    <section className="panel">
      <h2 className="h2">LoanLink</h2>
      <p className="subtle">This demo screen simulates the instant handoff to the LendingScape backend with a secure POST.</p>
      <p><strong>Offer:</strong> Working Capital · up to 20,000 ZMW<br/>Based on your Passport level & behavior score.</p>
      <div style={{display:'flex', gap:10}}>
        <button className="btn">Apply (demo)</button>
        <button className="tab">Upload (placeholder)</button>
      </div>
    </section>
  );
}
