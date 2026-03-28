import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn what Salary Calculator does and why it exists.',
};

export default function AboutPage() {
  return (
    <section className="simple-page">
      <div className="container">
        <article className="card">
          <h1>About Salary Calculator</h1>
          <p>
            Salary Calculator is a lightweight pay conversion tool built to help people compare income across hourly,
            daily, weekly, monthly, and annual views without friction.
          </p>
          <p>
            It is designed as a static-first Next.js site so it loads quickly, stays easy to maintain, and gives search
            engines clear, useful content around common salary conversion questions.
          </p>
        </article>
      </div>
    </section>
  );
}
