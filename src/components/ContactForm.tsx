import { useState } from 'react';

const FIELDS = [
  { id: 'name',     label: 'Your Name',       placeholder: 'Jane Smith',            type: 'text'  },
  { id: 'business', label: 'Business Name',   placeholder: "Smith's Auto Detail",   type: 'text'  },
  { id: 'email',    label: 'Email Address',   placeholder: 'jane@yourbusiness.com', type: 'email' },
  { id: 'phone',    label: 'Phone Number',    placeholder: '(314) 000-0000',        type: 'tel'   },
] as const;

type FieldId = typeof FIELDS[number]['id'];
type FormState = Record<FieldId, string>;

export default function ContactForm() {
  const [form, setForm]           = useState<FormState>({ name: '', business: '', email: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused]     = useState<string | null>(null);
  const [sending, setSending]     = useState(false);

  const filled   = FIELDS.filter(f => form[f.id].trim() !== '').length;
  const progress = (filled / FIELDS.length) * 100;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '0a651aa6-3a0a-4611-b177-338884f1da8a',
          subject: 'New Consultation Request — Digital Downtown Main',
          from_name: form.name,
          ...form,
        }),
      });
      const data = await res.json();
      if (data.success) setSubmitted(true);
      else alert('Something went wrong. Please call us at 314-753-2893.');
    } catch {
      alert('Something went wrong. Please call us at 314-753-2893.');
    } finally {
      setSending(false);
    }
  };

  const inputStyle = (id: string): React.CSSProperties => ({
    background:   focused === id ? '#fff' : '#f4f7fb',
    border:       `1px solid ${focused === id ? 'var(--accent)' : 'rgba(0,0,0,0.12)'}`,
    borderRadius: '8px',
    color:        'var(--text)',
    fontFamily:   "'DM Sans', Arial, sans-serif",
    fontSize:     '0.95rem',
    padding:      '13px 16px',
    outline:      'none',
    width:        '100%',
    boxShadow:    focused === id ? '0 0 0 3px var(--accent-dim)' : 'none',
    transition:   'all .22s',
  });

  if (submitted) {
    return (
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center', padding:'2rem 1rem', gap:'16px', minHeight:'340px', justifyContent:'center' }}>
        <div style={{ width:'80px', height:'80px', borderRadius:'50%', background:'var(--accent-dim)', border:'1px solid var(--accent-border)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <h3 style={{ fontFamily:"'Plus Jakarta Sans', Arial, sans-serif", fontSize:'1.6rem', fontWeight:700, color:'var(--text)' }}>
          You're on our radar!
        </h3>
        <p style={{ color:'var(--text-muted)', fontSize:'1rem', lineHeight:1.65, maxWidth:'300px' }}>
          Thanks for reaching out. We'll be in touch within one business day to talk about your St. Louis storefront.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'0' }}>
      {/* Header + progress bar */}
      <div style={{ marginBottom:'24px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'8px' }}>
          <h3 style={{ fontFamily:"'Plus Jakarta Sans', Arial, sans-serif", fontSize:'1.2rem', fontWeight:700, color:'var(--text)' }}>
            Book Your Free Consultation
          </h3>
          <span style={{ fontSize:'11px', fontWeight:700, color:'var(--accent)' }}>{filled}/{FIELDS.length}</span>
        </div>
        <div style={{ height:'3px', background:'rgba(0,0,0,0.08)', borderRadius:'100px', overflow:'hidden' }}>
          <div style={{ height:'100%', width:`${progress}%`, background:'linear-gradient(to right, var(--accent), var(--accent-hover))', borderRadius:'100px', transition:'width .35s cubic-bezier(.4,0,.2,1)' }} />
        </div>
      </div>

      {/* Fields */}
      <div style={{ display:'flex', flexDirection:'column', gap:'18px', marginBottom:'22px' }}>
        {FIELDS.map(f => (
          <div key={f.id} style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
            <label style={{ fontSize:'10.5px', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--text-muted)' }}>
              {f.label}
            </label>
            <input
              type={f.type}
              placeholder={f.placeholder}
              value={form[f.id]}
              onChange={e => setForm({ ...form, [f.id]: e.target.value })}
              onFocus={() => setFocused(f.id)}
              onBlur={() => setFocused(null)}
              style={inputStyle(f.id)}
              required
            />
          </div>
        ))}
      </div>

      {/* Response time indicator */}
      <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'14px', padding:'10px 14px', background:'var(--accent-dim)', border:'1px solid var(--accent-border)', borderRadius:'8px' }}>
        <span style={{ width:'8px', height:'8px', borderRadius:'50%', background:'#22c55e', flexShrink:0, animation:'pulseDot 1.8s infinite' }} />
        <span style={{ fontSize:'0.8rem', color:'var(--text-muted)', fontWeight:500 }}>
          Avg. response time: <strong style={{ color:'var(--text)' }}>under 2 hours</strong>
        </span>
      </div>

      <button
        type="submit"
        disabled={sending}
        className="btn-primary"
        style={{ width:'100%', padding:'15px 28px', fontSize:'0.975rem', opacity: sending ? 0.7 : 1 }}
      >
        {sending ? 'Sending…' : 'Send My Free Consultation Request →'}
      </button>
      <p style={{ fontSize:'0.78rem', color:'rgba(13,26,38,0.4)', textAlign:'center', marginTop:'10px' }}>
        No spam, ever. We'll reach out within one business day.
      </p>
    </form>
  );
}
