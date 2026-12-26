import Link from 'next/link';
import Navbar from './components/Navbar';
import PricingSection from './components/PricingSection';
import FaqList from './components/FaqList';

const features = [
  {
    icon: '◫',
    title: 'One clear workspace',
    text: 'Projects, tasks, and docs live together so your team stops hunting across tabs.',
  },
  {
    icon: '◷',
    title: 'Live progress',
    text: 'Automatic timelines and status updates keep everyone aligned without status meetings.',
  },
  {
    icon: '◔',
    title: 'Insightful reporting',
    text: 'Turn daily work into dashboards that show velocity, workload, and blockers at a glance.',
  },
  {
    icon: '⌘',
    title: 'Workflow automation',
    text: 'Trigger handoffs, reminders, and notifications with simple rule-based automations.',
  },
  {
    icon: '⛨',
    title: 'Built-in security',
    text: 'Granular permissions, SSO, and audit logs designed for growing organizations.',
  },
  {
    icon: '⇄',
    title: 'Connected tools',
    text: 'Sync with the apps you already rely on through native integrations and an open API.',
  },
];

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Cadence';
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@cadence.example';

const testimonials = [
  {
    quote: 'Cadence replaced three different tools for us. Our weekly planning takes half the time it used to.',
    author: 'Maya Ellis',
    role: 'Head of Operations, Fieldnote',
  },
  {
    quote: 'The reporting is genuinely useful — leadership gets answers without pinging anyone for a spreadsheet.',
    author: 'Daniel Okafor',
    role: 'VP Product, Brightpath',
  },
  {
    quote: 'Onboarding the whole company took an afternoon. That says a lot about how thoughtful the product is.',
    author: 'Sofia Lind',
    role: 'Co-founder, Studio Meridian',
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Operations, without the clutter</p>
              <h1>Keep your team in cadence.</h1>
              <p className="hero-lead">
                Cadence brings projects, reporting, and communication into one calm
                workspace — so you can spend less time managing work and more time doing it.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href="/#get-started">Start your free trial</Link>
                <Link className="btn btn-outline" href="/#features">Explore features</Link>
              </div>
              <p className="hero-note">Free for 14 days · No credit card required</p>
            </div>

            <div className="hero-preview" aria-hidden="true">
              <div className="preview-header">
                <span className="dot" /><span className="dot" /><span className="dot" />
                <span className="preview-title">Q4 Launch Plan</span>
              </div>
              <div className="preview-body">
                <div className="preview-row"><span>Design system</span><span className="pill pill--done">Done</span></div>
                <div className="preview-row"><span>Landing page copy</span><span className="pill pill--done">Done</span></div>
                <div className="preview-row"><span>Onboarding flow</span><span className="pill pill--active">In progress</span></div>
                <div className="preview-row"><span>Analytics setup</span><span className="pill">Queued</span></div>
                <div className="preview-chart">
                  <div style={{ height: '38%' }} /><div style={{ height: '62%' }} />
                  <div style={{ height: '54%' }} /><div style={{ height: '78%' }} />
                  <div style={{ height: '92%' }} /><div style={{ height: '70%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="container trusted">
            <span>Trusted by thoughtful teams at</span>
            <div className="logo-row">
              <strong>FIELNOTE</strong><strong>BRIGHTPATH</strong>
              <strong>MERIDIAN</strong><strong>HOLLOWAY</strong>
            </div>
          </div>
        </section>

        <section className="section features" id="features">
          <div className="container">
            <div className="section-center">
              <p className="eyebrow">Why Cadence</p>
              <h2>Everything your team needs, nothing it doesn't.</h2>
              <p className="section-lead">Purpose-built tools that stay out of the way.</p>
            </div>
            <div className="feature-grid">
              {features.map((feature) => (
                <article className="feature-card" key={feature.title}>
                  <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <PricingSection />

        <section className="section testimonials" id="testimonials">
          <div className="container">
            <div className="section-center">
              <p className="eyebrow">Customer stories</p>
              <h2>Loved by teams who value focus.</h2>
            </div>
            <div className="testimonial-grid">
              {testimonials.map((item) => (
                <figure className="testimonial-card" key={item.author}>
                  <blockquote>“{item.quote}”</blockquote>
                  <figcaption>
                    <strong>{item.author}</strong>
                    <span>{item.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <FaqList />

        <section className="cta" id="get-started">
          <div className="container cta-inner">
            <p className="eyebrow">Ready when you are</p>
            <h2>Bring your team into cadence.</h2>
            <p>Set up your first workspace in minutes. Invite your team and start moving together.</p>
            <a className="btn btn-light" href={`mailto:${contactEmail}`}>Start free trial</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Link className="brand" href="/">
            <span className="brand-icon" aria-hidden="true">◈</span> {siteName}
          </Link>
          <p>© {new Date().getFullYear()} {siteName} Software, Inc. All rights reserved.</p>
          <div className="footer-links">
            <Link href="/pricing">Pricing</Link>
            <Link href="/#faq">FAQ</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
