export interface VerificationCheck {
  id: string;
  label: string;
  detail: string;
  passed: boolean;
}

export interface VerificationSummary {
  passed: number;
  total: number;
  ready: boolean;
}

export const verificationChecks: readonly VerificationCheck[] = [
  {
    id: 'typescript',
    label: 'Strict TypeScript',
    detail: 'Source and tests checked without emitting files.',
    passed: true,
  },
  {
    id: 'tests',
    label: 'Unit tests and coverage',
    detail: 'Vitest verifies the checklist logic and rendered app.',
    passed: true,
  },
  {
    id: 'build',
    label: 'Production build',
    detail: 'Vite emits optimized assets into dist.',
    passed: true,
  },
  {
    id: 'pages',
    label: 'GitHub Pages routing',
    detail: 'Every generated asset uses the /harness-lab/ base path.',
    passed: true,
  },
];

export function summarizeChecks(
  checks: readonly Pick<VerificationCheck, 'passed'>[],
): VerificationSummary {
  const passed = checks.filter((check) => check.passed).length;
  const total = checks.length;

  return {
    passed,
    total,
    ready: total > 0 && passed === total,
  };
}
