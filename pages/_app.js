import '../styles/globals.css';
import Link from 'next/link';
import { useRouter } from 'next/router';

function Nav() {
  const router = useRouter();
  const tabs = [
    ["Home", "/"],
    ["IOUs", "/ious"],
    ["Missions", "/missions"],
    ["Passports", "/passports"],
    ["BNPL", "/bnpl"],
    ["LoanLink", "/loanlink"],
    ["Settings", "/settings"],
  ];
  return (
    <header className="header">
      <nav className="nav">
        <span className="badge">MulaNEX</span>
        <div className="tabs">
          {tabs.map(([label, href]) => {
            const active = router.pathname === href;
            return (
              <Link key={href} href={href} className={`tab ${active ? 'active' : ''}`}>
                {label}
              </Link>
            );
          })}
        </div>
        <div style={{marginLeft:'auto'}} className="subtle small">Demo • Feature switches in Settings</div>
      </nav>
    </header>
  );
}

export default function App({ Component, pageProps }) {
  return (
    <>
      <Nav />
      <main className="container">
        <Component {...pageProps} />
        <div className="footer">© 2025 MulaNEX · Demo UI</div>
      </main>
    </>
  );
}
