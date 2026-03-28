# Salary Calculator

A fast, SEO-friendly microtool website built with Next.js App Router and TypeScript. It helps users convert hourly wages into annual salary, monthly income, weekly pay, and daily earnings.

## Pages

- /
- /about
- /privacy
- /terms
- /contact
- /robots.txt
- /sitemap.xml

## Local development

```bash
npm install
npm run build
npm run dev
```

## Environment variable

Create a `.env.local` file:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Notes

- Static-first structure for speed and easy deployment
- Accessible semantic layout
- Sitemap and robots generated from `NEXT_PUBLIC_SITE_URL`

## Later: AdSense placeholder

AdSense is intentionally not included yet because the domain and approval flow are not ready. When the site is live on its final domain, add a compliant cookie/privacy update and then integrate AdSense.
