import type { Metadata } from 'next';
import SalaryCalculator from '@/components/salary-calculator';

export const metadata: Metadata = {
  title: 'Free Salary Calculator for Hourly, Weekly, Monthly, and Annual Pay',
  description:
    'Use this free salary calculator to convert hourly wages into annual salary, monthly income, weekly pay, and daily earnings online.',
};

const faqs = [
  {
    question: 'How do I convert hourly pay to annual salary?',
    answer:
      'Multiply your hourly rate by the number of hours you work per week and the number of weeks you work per year. This calculator does that instantly.',
  },
  {
    question: 'Can I estimate monthly income?',
    answer:
      'Yes. The tool divides annual salary by 12 to show a quick monthly estimate, which is useful for budgeting and comparing job offers.',
  },
  {
    question: 'Does this include taxes or deductions?',
    answer:
      'No. It is a gross pay calculator for simple income conversion. Tax withholding, benefits, and overtime rules are not included.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container grid hero-grid">
          <div>
            <p style={{ color: '#2563eb', fontWeight: 700, marginBottom: '0.75rem' }}>Free online microtool</p>
            <h1>Salary Calculator</h1>
            <p>
              Convert hourly wages into annual salary, monthly income, weekly pay, and daily earnings in seconds.
              This free salary calculator is useful for job comparisons, budgeting, side hustles, and compensation planning.
            </p>
            <ul className="cta-list">
              <li>Fast hourly to annual salary conversion</li>
              <li>Simple, accessible input flow</li>
              <li>Static-first Next.js build for speed</li>
            </ul>
          </div>
          <div className="card">
            <h2 style={{ fontSize: '1.4rem' }}>Why people search for a salary calculator</h2>
            <p>
              Salary comparisons are easier when pay is normalized across hourly, weekly, monthly, and yearly views.
              This tool helps users estimate earnings quickly without spreadsheets.
            </p>
            <div className="kpi" aria-label="Feature highlights">
              <div>
                <strong>5</strong>
                <span>Pay views in one screen</span>
              </div>
              <div>
                <strong>0</strong>
                <span>Sign-up required</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SalaryCalculator />
        </div>
      </section>

      <section className="section">
        <div className="container grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          <article className="card">
            <h2>Popular use cases</h2>
            <ul className="cta-list">
              <li>Compare hourly jobs with salaried roles</li>
              <li>Estimate monthly income for budgeting</li>
              <li>Check weekly pay before accepting shifts</li>
              <li>Convert gross annual pay into simpler planning numbers</li>
            </ul>
          </article>
          <article className="card">
            <h2>Built for SEO and speed</h2>
            <p>
              The site uses semantic headings, useful explanatory copy, crawlable static pages, and environment-based sitemap and robots generation using NEXT_PUBLIC_SITE_URL.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container card">
          <h2>Salary calculator FAQ</h2>
          <div className="grid">
            {faqs.map((faq) => (
              <article key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
