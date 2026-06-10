'use client';

const skillGroups = [
  {
    label: 'Frontend',
    style: { background: 'var(--chip-dev)', color: 'var(--chip-dev-text)' },
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    style: { background: 'var(--chip-dev)', color: 'var(--chip-dev-text)' },
    items: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
  },
  {
    label: 'Adobe Suite',
    style: { background: 'var(--chip-adobe)', color: 'var(--chip-adobe-text)' },
    items: ['Photoshop', 'Illustrator', 'After Effects', 'Figma'],
  },
  {
    label: 'Data',
    style: { background: 'var(--chip-data)', color: 'var(--chip-data-text)' },
    items: ['Python', 'Pandas', 'SQL', 'D3.js'],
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
            Developer who cares about{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--pink)' }}>
              the full picture.
            </em>
          </h2>
          <p style={{
            fontFamily: 'var(--serif)', fontSize: '18px', fontStyle: 'italic',
            fontWeight: 300, color: 'var(--text-mid)', lineHeight: 1.85,
            marginBottom: '1.5rem',
          }}>
            "I'm drawn to work that lives at the intersection of code,
            design, and data — where technical decisions are also
            aesthetic ones."
          </p>
          <p style={{
            fontSize: '13px', fontWeight: 300, color: 'var(--text-mid)',
            lineHeight: 1.85,
          }}>
            I build full-stack web apps, design with the Adobe Suite, and
            turn raw datasets into things worth looking at. Currently open
            to freelance and full-time roles.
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
