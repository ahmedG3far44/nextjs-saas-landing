'use client';

import { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    monthly: 19,
    annual: 15,
    description: 'For small teams getting organized.',
    features: ['Up to 10 members', 'Unlimited projects', 'Basic reporting', 'Email support'],
  },
  {
    name: 'Growth',
    monthly: 49,
    annual: 39,
    description: 'For teams scaling their workflow.',
    featured: true,
    features: ['Up to 50 members', 'Advanced dashboards', 'Automations & integrations', 'Priority support'],
  },
  {
    name: 'Enterprise',
    monthly: 99,
    annual: 79,
    description: 'For organizations with custom needs.',
    features: ['Unlimited members', 'SSO & audit logs', 'Custom roles', 'Dedicated success manager'],
  },
];

export default function PricingSection({ heading = 'Simple, transparent pricing' }) {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        <div className="section-center">
          <p className="eyebrow">Pricing</p>
          <h2>{heading}</h2>
          <p className="section-lead">Start with a 14-day free trial. No credit card required.</p>

          <div className="billing-toggle" role="group" aria-label="Billing period">
            <button
              type="button"
              className={!annual ? 'is-active' : ''}
              onClick={() => setAnnual(false)}
            >
              Monthly
            </button>
            <button
              type="button"
              className={annual ? 'is-active' : ''}
              onClick={() => setAnnual(true)}
            >
              Annual <span className="save-badge">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => {
            const price = annual ? plan.annual : plan.monthly;
            return (
              <article className={`plan-card ${plan.featured ? 'is-featured' : ''}`} key={plan.name}>
                {plan.featured && <span className="popular-badge">Most popular</span>}
                <h3>{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
                <p className="plan-price">
                  <strong>${price}</strong><span>/ user / month</span>
                </p>
                <ul>
                  {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <a className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'} btn-full`} href="/#get-started">
                  Get started
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
