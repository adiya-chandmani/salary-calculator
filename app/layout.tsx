import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Salary Calculator',
    template: '%s | Salary Calculator',
  },
  description:
    'Free salary calculator to convert hourly pay to annual salary, monthly income, weekly pay, and daily earnings in seconds.',
  applicationName: 'Salary Calculator',
  keywords: [
    'salary calculator',
    'hourly to salary calculator',
    'annual salary calculator',
    'monthly salary calculator',
    'paycheck calculator',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Salary Calculator',
    description:
      'Calculate annual, monthly, weekly, daily, and hourly earnings with a fast free online salary calculator.',
    url: siteUrl,
    siteName: 'Salary Calculator',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Salary Calculator',
    description:
      'Calculate annual, monthly, weekly, daily, and hourly earnings with a fast free online salary calculator.',
  },
};

const navItems = [
  ['Home', '/'],
  ['About', '/about'],
  ['Privacy', '/privacy'],
  ['Terms', '/terms'],
  ['Contact', '/contact'],
] as const;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <header className="header">
            <div className="container nav-wrap">
              <Link href="/" className="brand">Salary Calculator</Link>
              <nav aria-label="Primary navigation" className="nav">
                {navItems.map(([label, href]) => (
                  <Link key={href} href={href} className="nav-link">
                    {label}
                  </Link>
                ))}
              </nav>
            </div>
          </header>
          <main>{children}</main>
          <footer className="footer">
            <div className="container footer-inner">
              <p>© {new Date().getFullYear()} Salary Calculator</p>
              <p>Built for fast, accessible income conversions.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
