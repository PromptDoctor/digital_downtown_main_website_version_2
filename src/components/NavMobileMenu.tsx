import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'how',      label: 'How It Works' },
  { id: 'about',    label: 'About' },
  { id: 'stats',    label: 'The Data' },
  { id: 'faq',      label: 'FAQ' },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
}

export default function NavMobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      {/* Hamburger button */}
      <button
        className="mobile-nav-btn"
        onClick={() => setOpen(o => !o)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        style={{
          background: 'transparent', border: 'none', cursor: 'pointer',
          display: 'flex', flexDirection: 'column', gap: '5px', padding: '8px',
        }}
      >
        {[0, 1, 2].map(i => (
          <span
            key={i}
            style={{
              display: 'block', width: '24px', height: '2px',
              background: '#fff', borderRadius: '2px',
              transition: 'all .25s',
              transform: open
                ? i === 0 ? 'rotate(45deg) translate(5px,5px)'
                : i === 2 ? 'rotate(-45deg) translate(5px,-5px)'
                : 'scaleX(0)'
                : 'none',
              opacity: open && i === 1 ? 0 : 1,
            }}
          />
        ))}
      </button>

      {/* Dropdown */}
      {open && (
        <div
          style={{
            position: 'fixed', top: '72px', left: 0, right: 0, zIndex: 999,
            background: 'rgba(8,15,26,0.99)', backdropFilter: 'blur(24px)',
            borderBottom: '1px solid rgba(255,255,255,0.09)',
            padding: '16px 28px 24px',
            animation: 'mobileMenuIn .25s cubic-bezier(.4,0,.2,1)',
          }}
        >
          {NAV_LINKS.map(l => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={e => { e.preventDefault(); go(l.id); }}
              style={{
                display: 'block', padding: '13px 0',
                fontSize: '1rem', fontWeight: 600,
                color: 'rgba(255,255,255,0.8)',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => go('contact')}
            style={{
              marginTop: '16px', width: '100%',
              fontFamily: "'DM Sans', Arial, sans-serif",
              fontSize: '0.95rem', fontWeight: 700,
              color: '#080f1a', background: 'var(--accent)',
              border: 'none', padding: '13px 20px',
              borderRadius: '8px', cursor: 'pointer',
            }}
          >
            Book a Free Consultation
          </button>
        </div>
      )}
    </>
  );
}
