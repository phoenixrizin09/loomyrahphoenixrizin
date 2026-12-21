import Link from 'next/link';
import Head from 'next/head';
import { readFileSync } from 'fs';
import { join } from 'path';

function loadMemes() {
  const jsonPath = join(process.cwd(), 'public', 'memes.json');
  return JSON.parse(readFileSync(jsonPath, 'utf-8'));
}

export async function getStaticPaths() {
  const memes = loadMemes();
  const paths = memes.map((m) => ({
    params: { categorySlug: m.category_slug, memeSlug: m.slug },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const memes = loadMemes();
  const m = memes.find((mem) => mem.category_slug === params.categorySlug && mem.slug === params.memeSlug);

  if (!m) {
    return { notFound: true };
  }

  const base = 'https://loomyrahphoenixrizin.pages.dev';
  const permalink = `${base}/memes/${m.category_slug}/${m.slug}/`;
  const imageUrl = `${base}/images/memes/${m.category_slug}/${m.filename}`;

  return {
    props: {
      meme: m,
      permalink,
      imageUrl,
    },
  };
}

export default function MemePage({ meme, permalink, imageUrl }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }}>
      <Head>
        <title>{meme.slug.replace(/-/g, ' ')} — Memes — LOOMYRAH</title>
        <meta name="description" content={meme.caption} />
        <meta property="og:title" content={meme.slug.replace(/-/g, ' ')} />
        <meta property="og:description" content={meme.caption} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:url" content={permalink} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={imageUrl} />
      </Head>
      <a href="#main-content" className="skip-link" style={{ position: 'absolute', top: '-100px', left: 0, background: '#42C8C1', color: '#050505', padding: '0.75rem 1.5rem', zIndex: 10000, borderRadius: '0 0 8px 8px', textDecoration: 'none', fontWeight: 'bold' }}>
        Skip to main content
      </a>
      <div id="main-content">
        <nav style={{ marginBottom: '1rem' }}>
          <Link href={`/memes/${meme.category_slug}`} style={{ color: '#B99AEF', textDecoration: 'none', marginRight: '1rem' }}>
            ← Back to {meme.category.replace(/^\d+\s*/, '')}
          </Link>
          <Link href="/memes" style={{ color: '#B99AEF', textDecoration: 'none' }}>
            All Memes
          </Link>
        </nav>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', alignItems: 'start' }}>
          <article style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(86, 50, 138, 0.2)', borderRadius: '15px', overflow: 'hidden' }}>
            <div style={{ position: 'relative', paddingTop: '100%', overflow: 'hidden', background: '#0f1a2a' }}>
              <img
                src={`/images/memes/${meme.category_slug}/${meme.filename}`}
                alt={meme.alt}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', background: '#050505', display: 'block' }}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div style={{ padding: '1.5rem' }}>
              <h1 style={{ margin: '0 0 0.5rem 0', fontSize: 'clamp(1.5rem, 4vw, 2rem)', color: '#F3F0F8' }}>{meme.slug.replace(/-/g, ' ')}</h1>
              <p style={{ color: '#B99AEF', lineHeight: 1.6, margin: '0 0 0.75rem 0' }}>{meme.caption}</p>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(permalink)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1px solid #42C8C1', borderRadius: '6px', color: '#42C8C1', textDecoration: 'none', fontSize: '0.85rem' }}
                >
                  Share on Facebook
                </a>
                <a
                  href={`https://x.com/intent/post?text=${encodeURIComponent(meme.caption)}&url=${encodeURIComponent(permalink)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1px solid #42C8C1', borderRadius: '6px', color: '#42C8C1', textDecoration: 'none', fontSize: '0.85rem' }}
                >
                  Share on X
                </a>
                <a
                  href={`https://bsky.app/intent/compose?text=${encodeURIComponent(meme.caption + ' ' + permalink)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1px solid #42C8C1', borderRadius: '6px', color: '#42C8C1', textDecoration: 'none', fontSize: '0.85rem' }}
                >
                  Share on Bluesky
                </a>
                <a
                  href={`https://mastodon.social/share?text=${encodeURIComponent(meme.caption + ' ' + permalink)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1px solid #42C8C1', borderRadius: '6px', color: '#42C8C1', textDecoration: 'none', fontSize: '0.85rem' }}
                >
                  Share on Mastodon
                </a>
                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(permalink);
                      const btn = event.currentTarget;
                      const orig = btn.textContent;
                      btn.textContent = 'Copied';
                      setTimeout(() => (btn.textContent = orig), 1500);
                    } catch (e) {}
                  }}
                  style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1px solid #42C8C1', borderRadius: '6px', color: '#42C8C1', textDecoration: 'none', fontSize: '0.85rem', cursor: 'pointer' }}
                >
                  Copy link
                </button>
                <a
                  href={`/images/memes/${meme.category_slug}/${meme.filename}`}
                  download
                  style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1px solid #42C8C1', borderRadius: '6px', color: '#42C8C1', textDecoration: 'none', fontSize: '0.85rem' }}
                >
                  Download image
                </a>
              </div>
              <p style={{ fontSize: '0.85rem', opacity: 0.7, marginTop: '1rem' }}>{meme.alt}</p>
            </div>
          </article>

          <aside style={{ maxWidth: '400px' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(86, 50, 138, 0.2)', borderRadius: '15px', padding: '1.5rem', position: 'sticky', top: '2rem' }}>
              <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.25rem', marginBottom: '1rem' }}>About this meme</h2>
              <p style={{ color: '#B99AEF', fontSize: '0.9rem', lineHeight: 1.7, margin: '0 0 1rem 0' }}>{meme.caption}</p>
              <p style={{ fontSize: '0.85rem', opacity: 0.8, margin: 0 }}>
                Category: <strong>{meme.category.replace(/^\d+\s*/, '')}</strong>
              </p>
            </div>
          </aside>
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
