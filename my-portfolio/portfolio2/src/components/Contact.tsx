'use client';

export default function Contact() {
  return (
    <section id="contact" style={{
      padding: '7rem 2.5rem',
      borderTop: '0.5px solid var(--border)',
      background: 'var(--blush)',
      textAlign: 'center',
    }}>
      <p style={{
        fontSize: '10px', fontWeight: 400, letterSpacing: '0.18em',
        textTransform: 'uppercase', color: 'var(--pink-muted)',
        marginBottom: '1.25rem',
      }}>
        Contact
      </p>
      <h2 style={{
        fontFamily: 'var(--serif)', fontWeight: 300,
        fontSize: 'clamp(36px, 5vw, 62px)', color: 'var(--text-dark)',
        lineHeight: 1.1, marginBottom: '1rem',
      }}>
        Let's work together.
      </h2>
      <p style={{
        fontSize: '13px', fontWeight: 300, color: 'var(--text-light)',
        lineHeight: 1.7, marginBottom: '2.5rem',
      }}>
        Open to freelance, full-time, and interesting collaborations.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', flexWrap: 'wrap' }}>
        {[
          { label: 'Email', href: 'mailto:you@example.com' },
          { label: 'GitHub', href: 'https://github.com' },
          { label: 'LinkedIn', href: 'https://linkedin.com' },
          { label: 'Resume ↓', href: '/resume.pdf' },
        ].map(link => (
          <a key={link.label} href={link.href} style={{
            fontSize: '11px', fontWeight: 400, letterSpacing: '0.14em',
            textTransform: 'uppercase', color: 'var(--text-mid)',
            textDecoration: 'none', borderBottom: '0.5px solid var(--pink-muted)',
            paddingBottom: '3px', transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--pink)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-mid)'}
          >
            {link.label}
          </a>
        ))}
      </div>

      <p style={{
        fontSize: '11px', fontWeight: 300, color: 'var(--text-light)',
        marginTop: '4rem', letterSpacing: '0.05em',
      }}>
        © {new Date().getFullYear()} · Built in Next.js · Designed with intention ♡
      </p>
    </section>
  );
}
