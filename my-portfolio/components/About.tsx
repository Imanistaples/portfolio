'use client';

const skillGroups = [
  {
    label: 'Frontend',
    style: { background: 'var(--chip-dev)', color: 'var(--chip-dev-text)' },
    items: ['HTML', 'CSS', 'Next.js'],
  },
  {
    label: 'Design',
    style: { background: 'var(--chip-adobe)', color: 'var(--chip-adobe-text)' },
    items: ['Photoshop', 'Illustrator', 'InDesign'],
  },
  {
    label: 'Code',
    style: { background: 'var(--chip-data)', color: 'var(--chip-data-text)' },
    items: ['Python', 'Information Security'],
  },
];

export default function About() {
  return (
    <section id="about" style={{
      padding: '6rem 2.5rem',
      borderTop: '0.5px solid var(--border)',
    }}>
      <div style={{
        maxWidth: '1100px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem',
        alignItems: 'start',
      }}>
        <div>
          <p style={{
            fontSize: '10px', fontWeight: 400, letterSpacing: '0.18em',
            textTransform: 'uppercase', color: 'var(--pink-muted)',
            marginBottom: '1.5rem',
          }}>
            About
          </p>
          <h2 style={{
            fontFamily: 'var(--serif)', fontWeight: 300,
            fontSize: 'clamp(32px, 3.5vw, 46px)', lineHeight: 1.1,
            color: 'var(--text-dark)', marginBottom: '1.75rem',
          }}>
            Hi, I'm Imani —{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--pink)' }}>
              nice to meet you.
            </em>
          </h2>
          <p style={{
            fontSize: '14px', fontWeight: 300, color: 'var(--text-mid)',
            lineHeight: 1.85, marginBottom: '1rem',
          }}>
            I'm a web development student in my final year, with a focus on
            frontend and a genuine love for design. I care a lot about how
            things look — and making sure they actually work too.
          </p>
          <p style={{
            fontSize: '14px', fontWeight: 300, color: 'var(--text-mid)',
            lineHeight: 1.85,
          }}>
            Outside of code I live in the Adobe Suite — Photoshop,
            Illustrator, and InDesign are basically second nature at this point.
            Still learning, always building, and trying to make the internet
            a little more beautiful.
          </p>
        </div>

        <div>
          <p style={{
            fontSize: '10px', fontWeight: 400, letterSpacing: '0.18em',
            textTransform: 'uppercase', color: 'var(--pink-muted)',
            marginBottom: '1.25rem',
          }}>
            Skills &amp; tools
          </p>
          {skillGroups.map(group => (
            <div key={group.label} style={{ marginBottom: '1.25rem' }}>
              <p style={{
                fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase',
                color: 'var(--text-light)', marginBottom: '0.5rem',
              }}>
                {group.label}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {group.items.map(item => (
                  <span key={item} style={{
                    fontSize: '11px', padding: '4px 11px',
                    borderRadius: '4px', ...group.style,
                  }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}