import './globals.css';

export const metadata = {
  title: 'Cadence — Calm operations for growing teams',
  description:
    'Cadence brings projects, reporting, and team communication into one focused workspace.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
