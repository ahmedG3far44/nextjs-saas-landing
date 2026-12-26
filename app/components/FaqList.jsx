'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How long does the free trial last?',
    answer: 'Every workspace starts with a 14-day free trial with full access to Growth features. No credit card is needed to begin.',
  },
  {
    question: 'Can I change plans later?',
    answer: 'Yes. Upgrade, downgrade, or cancel at any time from your billing settings. Changes take effect on your next billing cycle.',
  },
  {
    question: 'Does Cadence integrate with tools we already use?',
    answer: 'Cadence connects with Slack, GitHub, Google Calendar, and Zapier, plus a REST API for custom workflows.',
  },
  {
    question: 'How is our data secured?',
    answer: 'Data is encrypted in transit and at rest, with daily backups and role-based access controls. Enterprise plans include SSO and audit logs.',
  },
];

export default function FaqList() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section faq" id="faq">
      <div className="container faq-layout">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2>Questions, answered.</h2>
          <p className="section-lead">Everything you need to know before getting started.</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <p>{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
