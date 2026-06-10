'use client';

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '8rem 2.5rem 5rem',
      background: 'linear-gradient(160deg, #f9ede8 0%, #f3dada 40%, #ecdcdc 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div aria-hidden style={{
        position: 'absolute', top: '-10%', right: '-8%',
        width: '42vw', height: '42vw', maxWidth: '560px', maxHeight: '560px',
        borderRadius: '50%',
        background: 'radial-gradient(circle at 40% 40%, #e8c4c4 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div aria-hidden style={{
        position: 'absolute', bottom: '8%', left: '5%',
        width: '18vw', height: '18vw', maxWidth: '220px', maxHeight: '220px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, #e8d0d0 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '680px', position: 'relative' }}>
        <p style={{
          fontSize: '11px', fontWeight: 400, letterSpacing: '0.18em',
          textTransform: 'uppercase', color: 'var(--pink)',
          marginBottom: '1.25rem',
        }}>
          Portfolio — 2025
        </p>

        <h1 style={{
          fontFamily: 'var(--serif)', fontWeight: 300,
          fontSize: 'clamp(48px, 6.5vw, 80px)', lineHeight: 1.08,
          color: 'var(--text-dark)', marginBottom: '1.5rem',
        }}>
          Full-stack developer<br />
          <em style={{ fontStyle: 'italic', color: 'var(--pink)' }}>
            &amp; creative technologist.
          </em>
        </h1>

        <p style={{
          fontSize: '14px', fontWeight: 300, color: 'var(--text-mid)',
          lineHeight: 1.85, maxWidth: '440px', marginBottom: '2.5rem',
        }}>
          I build for the web and make data beautiful — from pixel-perfect
          frontends to backend systems, design tooling, and analytics.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '2.5rem' }}>
          {['React / Next.js', 'Node.js', 'Adobe Suite', 'Data Analysis', 'UI Design'].map(tag => (
            <span key={tag} style={{
              fontSize: '10px', fontWeight: 400, letterSpacing: '0.08em',
              textTransform: 'uppercase', padding: '5px 12px',
              border: '0.5px solid var(--pink-muted)', color: 'var(--text-light)',
              borderRadius: '20px',
            }}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="#projects" style={{
            padding: '0.7rem 1.6rem', background: 'var(--text-dark)',
            color: 'var(--cream)', fontSize: '11px', fontWeight: 400,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            textDecoration: 'none', transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            View projects →
          </a>
          <a href="#contact" style={{
            padding: '0.7rem 1.6rem',
            border: '0.5px solid var(--pink-muted)', color: 'var(--pink)',
            fontSize: '11px', fontWeight: 400, letterSpacing: '0.12em',
            textTransform: 'uppercase', textDecoration: 'none',
            background: 'transparent', transition: 'background 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(232,208,207,0.4)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
