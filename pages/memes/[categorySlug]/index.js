import Link from 'next/link';
import Head from 'next/head';
import { readFileSync } from 'fs';
import { join } from 'path';

const CATEGORIES = [
  { name: '01 Memes & Satire', slug: 'memes-and-satire', label: 'Memes & Satire' },
  { name: '02 Social Commentary', slug: 'social-commentary', label: 'Social Commentary' },
  { name: '03 Stigma-Busting Graphics', slug: 'stigma-busting-graphics', label: 'Stigma-Busting Graphics' },
  { name: '04 Advocacy Art', slug: 'advocacy-art', label: 'Advocacy Art' },
  { name: '05 Expectation vs. Reality', slug: 'expectation-vs-reality', label: 'Expectation vs. Reality' },
  { name: '06 The Unfiltered Collection', slug: 'the-unfiltered-collection', label: 'The Unfiltered Collection' },
];

function loadMemes() {
  const jsonPath = join(process.cwd(), 'public', 'memes.json');
  return JSON.parse(readFileSync(jsonPath, 'utf-8'));
}

export async function getStaticPaths() {
  const memes = loadMemes();
  const paths = CATEGORIES.filter((c) => memes.some((m) => m.category_slug === c.slug)).map((cat) => ({
    params: { categorySlug: cat.slug },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const memes = loadMemes();
  const catMemes = memes.filter((m) => m.category_slug === params.categorySlug);
  const cat = CATEGORIES.find((c) => c.slug === params.categorySlug);

  return {
    props: {
      memes: catMemes,
      category: cat,
    },
  };
}

export default function CategoryPage({ memes, category }) {
  const permalink = (m) => `/memes/${m.category_slug}/${m.slug}/`;

  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }}>
      <Head>
        <title>{category.label} — Memes — LOOMYRAH</title>
        <meta name="description" content={`${category.label} — ${memes.length} memes by phoenixrizin09. Creative resistance: memes as creative voice, social commentary, advocacy.`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://loomyrahphoenixrizin.pages.dev/memes/${category.slug}`} />
        <meta property="og:title" content={`${category.label} — Memes — LOOMYRAH`} />
        <meta property="og:description" content={`${category.label} — ${memes.length} memes by phoenixrizin09. Creative resistance: memes as creative voice, social commentary, advocacy.`} />
        <meta property="og:image" content="https://loomyrahphoenixrizin.pages.dev/images/og-memes.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${category.label} — Memes — LOOMYRAH`} />
        <meta name="twitter:description" content={`${category.label} — ${memes.length} memes by phoenixrizin09. Creative resistance: memes as creative voice, social commentary, advocacy.`} />
        <meta name="twitter:image" content="https://loomyrahphoenixrizin.pages.dev/images/og-memes.png" />
      </Head>
      <a href="#main-content" className="skip-link" style={{ position: 'absolute', top: '-100px', left: 0, background: '#42C8C1', color: '#050505', padding: '0.75rem 1.5rem', zIndex: 10000, borderRadius: '0 0 8px 8px', textDecoration: 'none', fontWeight: 'bold' }}>
        Skip to main content
      </a>
      <div id="main-content">
        <nav style={{ marginBottom: '1rem' }}>
          <Link href="/memes" style={{ color: '#B99AEF', textDecoration: 'none', marginRight: '1rem' }}>
            ← All Memes
          </Link>
        </nav>
        <h1 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', fontWeight: '900', marginBottom: '0.5rem', color: '#B99AEF', textAlign: 'center' }}>
          {category.label}
        </h1>
        <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '2rem', color: '#D9B66F', fontWeight: '700', textAlign: 'center' }}>
          {memes.length} memes — creative voice, social commentary, advocacy
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {memes.map((m) => (
            <article
              key={m.slug}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(86, 50, 138, 0.2)',
                borderRadius: '12px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ position: 'relative', paddingTop: '100%', overflow: 'hidden', background: '#0f1a2a' }}>
                <Link href={permalink(m)} style={{ display: 'block', position: 'absolute', inset: 0 }}>
                  <img
                    src={`/images/memes/${m.category_slug}/${m.filename}`}
                    alt={m.alt}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    loading="lazy"
                    decoding="async"
                  />
                </Link>
              </div>
              <div style={{ padding: '1rem' }}>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem', color: '#F3F0F8' }}>{m.slug.replace(/-/g, ' ')}</h3>
                <p style={{ fontSize: '0.85rem', color: '#B99AEF', margin: '0 0 0.75rem 0', lineHeight: 1.5 }}>{m.caption}</p>
                <Link
                  href={permalink(m)}
                  style={{
                    display: 'inline-block',
                    padding: '0.4rem 0.8rem',
                    background: 'transparent',
                    border: '1px solid #D9B66F',
                    borderRadius: '6px',
                    color: '#D9B66F',
                    fontSize: '0.85rem',
                    textDecoration: 'none',
                    fontWeight: '600',
                  }}
                >
                  View meme →
                </Link>
              </div>
            </article>
          ))}
          {memes.length === 0 && (
            <p style={{ gridColumn: '1 / -1', textAlign: 'center', opacity: 0.6, fontStyle: 'italic', padding: '2rem 0' }}>
              The Unfiltered Collection is empty — pieces will appear here as they're added.
            </p>
          )}
        </div>

        <div style={{
        maxWidth: '100%',
        margin: '3rem auto',
        padding: '2rem',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(86, 50, 138, 0.2)',
        borderRadius: '15px',
        textAlign: 'left'
      }}>
          <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.7, marginBottom: '1rem' }}>
            Memes by phoenixrizin09 — injured worker, advocate, maker of 3mpwrApp. Share freely with credit.
          </p>
        </div>
      </div>
    </div>
  );
}
