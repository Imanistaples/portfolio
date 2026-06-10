'use client';
import { useState } from 'react';

const projects = [
  {
    category: 'Web',
    title: 'Coeur de Femme',
    description: 'A multi-page fashion blog built from scratch — editorial layout, scrolling marquee, newsletter signup, and a full shop highlight section.',
    tags: ['HTML', 'CSS', 'Next.js'],
    link: 'https://imanijstaples.webhostingforstudents.com/classes/1510/final/index.html',
    image: '/images/coeur.jpg',
  },
  {
    category: 'Web',
    title: 'True Cost Collective',
    description: 'An independent research guide to ethical fashion. No brand sponsorships — just honest, well-designed information.',
    tags: ['Next.js', 'CSS'],
    link: null,
    image: '/images/truecost.jpg',
  },
  {
    category: 'Code',
    title: "Millie's Perfect Batch",
    description: 'A cozy pixel art baking game built in Python with Pygame. Features original characters, scoring system, and hand-designed UI.',
    tags: ['Python', 'Pygame'],
    link: null,
    image: '/images/millie.png',
  },
  {
    category: 'Photoshop',
    title: 'Fairy Meadow Awaits',
    description: 'A dreamy Photoshop composite blending the Eiffel Tower into an enchanted meadow — ivy, wildflowers, glowing mushrooms, and a sleeping fawn.',
    tags: ['Photoshop'],
    link: null,
    image: '/images/fairymeadow.jpg',
  },
  {
    category: 'Photoshop',
    title: 'To Love, Is To Lose',
    description: 'A cinematic double-exposure composite with a moody rainy cityscape, dramatic lighting, and layered surrealist elements.',
    tags: ['Photoshop'],
    link: null,
    image: '/images/loveloss.png',
  },
  {
    category: 'Illustration',
    title: 'Sunset Bay',
    description: 'A fully hand-drawn vector illustration in Illustrator — a vibrant golden hour cityscape with animals, boats, and string lights.',
    tags: ['Illustrator'],
    link: null,
    image: '/images/sunsetbay.jpg',
  },
  {
    category: 'Print',
    title: 'BLOOM Print Ad',
    description: 'A print advertisement for a fictional botanical lip gloss brand — clean editorial layout with botanical photography and typographic hierarchy.',
    tags: ['InDesign', 'Photoshop'],
    link: null,
    image: '/images/bloom.png',
  },
  {
    category: 'Print',
    title: 'Luxe Flora Brochure',
    description: 'A two-sided trifold brochure for a luxury floral studio — scripted typography, blush palette, and a full service breakdown.',
    tags: ['InDesign'],
    link: null,
    image: '/images/luxeflora.png',
  },
];

const filters = ['All', 'Web', 'Code', 'Photoshop', 'Illustration', 'Print'];

export default function Projects() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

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
          marginBottom: '2.5rem',
        }}>
          Projects I'm proud of.
        </h2>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {filters.map(f => (
            <button key={f} onClick={() => setActive(f)} style={{
              fontSize: '11px', fontWeight: 400, letterSpacing: '0.1em',
              textTransform: 'uppercase', padding: '6px 16px',
              borderRadius: '20px', cursor: 'pointer',
              border: active === f ? '0.5px solid var(--pink)' : '0.5px solid var(--border)',
              background: active === f ? 'var(--pink)' : 'transparent',
              color: active === f ? 'white' : 'var(--text-light)',
              transition: 'all 0.2s',
            }}>
              {f}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
        }}>
          {filtered.map((p, i) => (
            <div key={i} style={{
              background: 'var(--cream)',
              border: '0.5px solid var(--border)',
              borderRadius: '8px',
              overflow: 'hidden',
              transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              cursor: 'pointer',
            }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'var(--pink-muted)';
                el.style.boxShadow = '0 20px 60px rgba(140,74,74,0.12)';
                const img = el.querySelector('img') as HTMLImageElement;
                if (img) img.style.height = 'auto';
                if (img) img.style.maxHeight = '600px';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'var(--border)';
                el.style.boxShadow = 'none';
                const img = el.querySelector('img') as HTMLImageElement;
                if (img) img.style.height = '280px';
                if (img) img.style.maxHeight = '280px';
              }}
            >
              <img
                src={p.image}
                alt={p.title}
                style={{
                  width: '100%',
                  height: '280px',
                  maxHeight: '280px',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'height 0.5s cubic-bezier(0.16, 1, 0.3, 1), max-height 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />

              <div style={{ padding: '1.5rem' }}>
                <p style={{
                  fontSize: '10px', fontWeight: 400, letterSpacing: '0.1em',
                  textTransform: 'uppercase', color: 'var(--pink-muted)',
                  marginBottom: '0.4rem',
                }}>
                  {p.category}
                </p>
                <h3 style={{
                  fontFamily: 'var(--serif)', fontWeight: 300, fontSize: '24px',
                  color: 'var(--text-dark)', marginBottom: '0.6rem',
                }}>
                  {p.title}
                </h3>
                <p style={{
                  fontSize: '13px', fontWeight: 300, color: 'var(--text-mid)',
                  lineHeight: 1.75, marginBottom: '1rem',
                }}>
                  {p.description}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" style={{
                      fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase',
                      color: 'var(--pink)', textDecoration: 'none',
                      borderBottom: '0.5px solid var(--pink-muted)', paddingBottom: '2px',
                      whiteSpace: 'nowrap', marginLeft: '1rem',
                    }}>
                      Visit →
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}