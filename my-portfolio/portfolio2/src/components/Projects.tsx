'use client';

const projects = [
  {
    type: 'Full-stack',
    title: 'Project One',
    description: 'A short punchy line about what this does and why it\'s interesting.',
    tags: ['Next.js', 'Postgres'],
  },
  {
    type: 'Data viz',
    title: 'Project Two',
    description: 'A dataset exploration turned into something actually beautiful.',
    tags: ['Python', 'D3.js'],
  },
  {
    type: 'Design + Dev',
    title: 'Project Three',
    description: 'Built and designed end-to-end, from brand identity to deployment.',
    tags: ['Illustrator', 'React'],
  },
  {
    type: 'Backend',
    title: 'Project Four',
    description: 'API, auth system, and data pipeline for a real-world use case.',
    tags: ['Node.js', 'Redis'],
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{
      padding: '6rem 2.5rem',
      borderTop: '0.5px solid var(--border)',
      background: 'var(--blush)',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p style={{
          fontSize: '10px', fontWeight: 400, letterSpacing: '0.18em',
          textTransform: 'uppercase', color: 'var(--pink-muted)',
          marginBottom: '0.75rem',
        }}>
          Selected work
        </p>
        <h2 style={{
          fontFamily: 'var(--serif)', fontWeight: 300,
          fontSize: 'clamp(30px, 3.5vw, 44px)', color: 'var(--text-dark)',
          marginBottom: '3rem',
        }}>
          Projects I'm proud of.
        </h2>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px',
        }}>
          {projects.map((p, i) => (
            <div key={i} style={{
              background: 'var(--cream)', border: '0.5px solid var(--border)',
              borderRadius: '8px', padding: '2rem',
              cursor: 'pointer', transition: 'border-color 0.2s, transform 0.2s',
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--pink-muted)';
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
              }}
            >
              <p style={{
                fontSize: '10px', fontWeight: 400, letterSpacing: '0.1em',
                textTransform: 'uppercase', color: 'var(--pink-muted)',
                marginBottom: '0.5rem',
              }}>
                {p.type}
              </p>
              <h3 style={{
                fontFamily: 'var(--serif)', fontWeight: 300, fontSize: '26px',
                color: 'var(--text-dark)', marginBottom: '0.6rem',
              }}>
                {p.title}
              </h3>
              <p style={{
                fontSize: '13px', fontWeight: 300, color: 'var(--text-mid)',
                lineHeight: 1.75, marginBottom: '1.25rem',
              }}>
                {p.description}
              </p>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{
                    fontSize: '10px', padding: '3px 10px', borderRadius: '20px',
                    background: 'var(--blush)', color: 'var(--pink)',
                    border: '0.5px solid var(--pink-light)',
                  }}>
                    {tag}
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
