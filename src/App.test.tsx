import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import App from './App';
import { summarizeChecks, verificationChecks } from './verification';

describe('summarizeChecks', () => {
  it('counts passing checks and reports readiness only when all pass', () => {
    expect(
      summarizeChecks([
        { passed: true },
        { passed: false },
        { passed: true },
      ]),
    ).toEqual({ passed: 2, total: 3, ready: false });

    expect(summarizeChecks([{ passed: true }, { passed: true }])).toEqual({
      passed: 2,
      total: 2,
      ready: true,
    });
  });

  it('does not report an empty checklist as ready', () => {
    expect(summarizeChecks([])).toEqual({ passed: 0, total: 0, ready: false });
  });
});

describe('App', () => {
  it('renders the complete foundation checklist and its summary', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain('<h1 id="hero-title">');
    expect(markup).toContain('The foundation is ready for the next experiment');
    expect(markup).toContain('04 / 04');

    for (const check of verificationChecks) {
      expect(markup).toContain(check.label);
    }
  });
});
