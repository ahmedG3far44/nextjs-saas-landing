import Link from 'next/link';
import Navbar from '../components/Navbar';
import PricingSection from '../components/PricingSection';

export const metadata = {
  title: 'Pricing — Cadence',
  description: 'Compare Cadence plans for starter, growth, and enterprise teams.',
};

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main>
        <PricingSection heading="Find the right plan for your team" />
        <section className="section pricing-footnote">
          <div className="container section-center">
            <p>All plans include a 14-day free trial and 24/7 access to our help center.</p>
            <Link className="btn btn-outline" href="/">Back to home</Link>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <Link className="brand" href="/"><span className="brand-icon" aria-hidden="true">◈</span> Cadence</Link>
          <p>© {new Date().getFullYear()} Cadence Software, Inc.</p>
        </div>
      </footer>
    </>
  );
}
