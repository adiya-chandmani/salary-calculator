'use client';

import { useMemo, useState } from 'react';

type PayPeriod = 'hourly' | 'annual';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

export default function SalaryCalculator() {
  const [mode, setMode] = useState<PayPeriod>('hourly');
  const [amount, setAmount] = useState('25');
  const [hoursPerWeek, setHoursPerWeek] = useState('40');
  const [weeksPerYear, setWeeksPerYear] = useState('52');

  const values = useMemo(() => {
    const parsedAmount = Number(amount || 0);
    const parsedHoursPerWeek = Number(hoursPerWeek || 0);
    const parsedWeeksPerYear = Number(weeksPerYear || 0);

    const annualSalary = mode === 'hourly'
      ? parsedAmount * parsedHoursPerWeek * parsedWeeksPerYear
      : parsedAmount;

    const hourlyRate = parsedHoursPerWeek > 0 && parsedWeeksPerYear > 0
      ? annualSalary / (parsedHoursPerWeek * parsedWeeksPerYear)
      : 0;

    const monthlyPay = annualSalary / 12;
    const weeklyPay = parsedWeeksPerYear > 0 ? annualSalary / parsedWeeksPerYear : 0;
    const dailyPay = parsedHoursPerWeek > 0 ? weeklyPay / 5 : 0;

    return {
      annualSalary,
      hourlyRate,
      monthlyPay,
      weeklyPay,
      dailyPay,
    };
  }, [amount, hoursPerWeek, mode, weeksPerYear]);

  return (
    <section className="card" aria-labelledby="salary-calculator-title">
      <h2 id="salary-calculator-title">Calculate salary from hourly pay or annual income</h2>
      <p>Convert hourly wages into annual salary, monthly pay, weekly earnings, and estimated daily income instantly.</p>
      <form>
        <div className="input-grid">
          <label>
            Starting from
            <select value={mode} onChange={(e) => setMode(e.target.value as PayPeriod)}>
              <option value="hourly">Hourly rate</option>
              <option value="annual">Annual salary</option>
            </select>
          </label>
          <label>
            {mode === 'hourly' ? 'Hourly rate (USD)' : 'Annual salary (USD)'}
            <input type="number" inputMode="decimal" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <label>
            Hours per week
            <input type="number" inputMode="decimal" min="0" step="0.5" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} />
          </label>
          <label>
            Weeks per year
            <input type="number" inputMode="decimal" min="1" step="1" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} />
          </label>
        </div>
      </form>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginTop: '1rem' }}>
        <article className="card" style={{ background: '#f8fbff' }}>
          <h3>Annual salary</h3>
          <p className="result">{formatCurrency(values.annualSalary)}</p>
        </article>
        <article className="card" style={{ background: '#f8fbff' }}>
          <h3>Monthly pay</h3>
          <p className="result">{formatCurrency(values.monthlyPay)}</p>
        </article>
        <article className="card" style={{ background: '#f8fbff' }}>
          <h3>Weekly pay</h3>
          <p className="result">{formatCurrency(values.weeklyPay)}</p>
        </article>
        <article className="card" style={{ background: '#f8fbff' }}>
          <h3>Daily pay</h3>
          <p className="result">{formatCurrency(values.dailyPay)}</p>
        </article>
        <article className="card" style={{ background: '#f8fbff' }}>
          <h3>Hourly rate</h3>
          <p className="result">{formatCurrency(values.hourlyRate)}</p>
        </article>
      </div>
      <p className="helper">
        Assumes a five-day workweek for the daily estimate. Always verify payroll details, taxes, overtime rules, and deductions separately.
      </p>
    </section>
  );
}
