
export function projectFutureValue(monthly: number, years: number, annualRate = 0.08) {
  const r = annualRate / 12;
  const n = years * 12;
  const fv = r === 0 ? monthly * n : monthly * ((Math.pow(1 + r, n) - 1) / r);
  const contributions = monthly * n;
  const returns = Math.max(0, fv - contributions);


  const series: number[] = [];
  for (let y = 0; y <= years; y++) {
    const months = y * 12;
    const v = r === 0 ? monthly * months : monthly * ((Math.pow(1 + r, months) - 1) / r);
    series.push(Math.round(v));
  }

  return { fv: Math.round(fv), contributions: Math.round(contributions), returns: Math.round(returns), series };
}

export function sampleCurve(monthly: number, years: number, annualRate = 0.08, samples = 40): number[] {
  const r = annualRate / 12;
  const out: number[] = [];
  for (let i = 0; i < samples; i++) {
    const months = (years * 12 * i) / (samples - 1);
    const v = r === 0 ? monthly * months : monthly * ((Math.pow(1 + r, months) - 1) / r);
    out.push(v);
  }
  return out;
}

export const CALC_DEFAULTS = {
  amount: 500,
  min: 100,
  max: 5000,
  step: 50,
  durations: [1, 3, 5, 10] as const,
  defaultDuration: 5,
  annualRate: 0.08,
};
