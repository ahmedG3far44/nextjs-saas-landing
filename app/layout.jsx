import './globals.css';

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Cadence';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: `${siteName} — Calm operations for growing teams`,
  description: `${siteName} brings projects, reporting, and team communication into one focused workspace.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
