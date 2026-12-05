import { summarizeChecks, verificationChecks } from './verification';

export default function App() {
  const summary = summarizeChecks(verificationChecks);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="/harness-lab/" aria-label="Harness Lab home">
          <span className="wordmark-mark" aria-hidden="true">H</span>
          Harness Lab
        </a>
        <span className="version">Foundation / 01</span>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow">A small surface for big ideas</p>
          <h1 id="hero-title">Build carefully.<br />Ship confidently.</h1>
          <p className="hero-copy">
            A focused React foundation with explicit checks, reproducible builds,
            and a deployment path that works from the first commit.
          </p>
          <div className="readiness" data-ready={summary.ready}>
            <span className="status-dot" aria-hidden="true" />
            {summary.ready
              ? 'The foundation is ready for the next experiment'
              : `${summary.passed} of ${summary.total} foundation checks are ready`}
          </div>
        </section>

        <section className="foundation" aria-labelledby="foundation-title">
          <div className="section-heading">
            <div>
              <p className="section-index">01 / Foundation</p>
              <h2 id="foundation-title">Verified by default</h2>
            </div>
            <p className="check-count" aria-label={`${summary.passed} of ${summary.total} checks included`}>
              {String(summary.passed).padStart(2, '0')} / {String(summary.total).padStart(2, '0')}
            </p>
          </div>

          <ul className="check-list">
            {verificationChecks.map((check) => (
              <li className="check-item" key={check.id}>
                <span className="check-icon" aria-hidden="true">✓</span>
                <div>
                  <h3>{check.label}</h3>
                  <p>{check.detail}</p>
                </div>
                <span className="check-status">{check.passed ? 'Included' : 'Pending'}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="footer">
        <span>React · TypeScript · Vite</span>
        <code>/harness-lab/</code>
      </footer>
    </div>
  );
}
