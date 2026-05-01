import { useState } from 'react';

const items = [
  {
    q: 'How long does it take to build my site?',
    a: "48 hours from the moment we complete your onboarding call. We move fast because your business can't afford to wait.",
  },
  {
    q: 'Do I own my website?',
    a: 'Yes — fully. The domain, the code, the content. Everything is yours. If you ever decide to move on, we hand over every file, no questions asked.',
  },
  {
    q: 'What if I want to cancel?',
    a: 'Cancel anytime with no penalty. We operate month-to-month because we believe the only way to keep your business is to keep earning it.',
  },
  {
    q: 'What is GEO optimization — and why does it matter?',
    a: "GEO (Generative Engine Optimization) is the practice of structuring your content so AI search engines like ChatGPT, Gemini, and Perplexity surface your business as the answer to local queries. It's the new frontier of search — and most agencies haven't caught up yet.",
  },
  {
    q: 'Will my site look good on mobile?',
    a: 'Every site we build is mobile-first by default. Over 60% of local searches happen on phones — we design for that reality from day one.',
  },
  {
    q: "What's included in the monthly retainer?",
    a: 'Ongoing content updates, performance monitoring, security patching, unlimited minor edits, and direct access to Brett. No ticketing systems, no wait queues — just fast, personal service.',
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            style={{
              background: '#ffffff',
              border: `1px solid ${isOpen ? 'var(--accent-border)' : 'var(--border)'}`,
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: isOpen ? '0 4px 24px rgba(0,0,0,0.1), 0 0 0 1px var(--accent-border)' : 'none',
              transition: 'all .25s cubic-bezier(.4,0,.2,1)',
            }}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center',
                justifyContent: 'space-between', gap: '16px',
                padding: '20px 24px', background: 'transparent',
                border: 'none', cursor: 'pointer', textAlign: 'left',
              }}
            >
              <span style={{
                fontFamily: "'Plus Jakarta Sans', Arial, sans-serif",
                fontSize: '0.975rem', fontWeight: 700,
                color: 'var(--text)', lineHeight: 1.4,
              }}>
                {item.q}
              </span>
              <span style={{
                width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
                background: isOpen ? 'var(--accent)' : 'var(--accent-dim)',
                border: '1px solid var(--accent-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: isOpen ? '#080f1a' : 'var(--accent)',
                transition: 'all .22s',
              }}>
                <svg
                  width="12" height="12" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round"
                  style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform .22s' }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </button>
            {isOpen && (
              <div style={{ padding: '0 24px 22px', animation: 'faqOpen .2s cubic-bezier(.4,0,.2,1)' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.75 }}>
                  {item.a}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
