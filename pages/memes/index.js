import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import SEO from '../../components/SEO';

// Error Boundary — catches render errors in the memes gallery so a single
// bad image or data entry never crashes the whole page.
class MemesErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error('Memes gallery error:', error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh', background: '#050505', color: '#F3F0F8',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          padding: 'clamp(1rem, 4vw, 2rem)', textAlign: 'center'
        }}>
          <Header active="/memes" />
          <div id="main-content" style={{ maxWidth: '100%', width: '100%', paddingTop: '4rem' }}>
            <h1>Memes</h1>
            <p style={{ color: '#ff4444', marginBottom: '1rem' }}>
              Something went wrong loading memes: {this.state.error?.message || this.state.error}
            </p>
            <button onClick={() => this.setState({ hasError: false, error: null })}>
              Try again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const CATEGORIES = [
  { name: '01 Memes & Satire', slug: 'memes-and-satire', label: 'Memes & Satire' },
  { name: '02 Social Commentary', slug: 'social-commentary', label: 'Social Commentary' },
  { name: '03 Stigma-Busting Graphics', slug: 'stigma-busting-graphics', label: 'Stigma-Busting Graphics' },
  { name: '04 Advocacy Art', slug: 'advocacy-art', label: 'Advocacy Art' },
  { name: '05 Expectation vs. Reality', slug: 'expectation-vs-reality', label: 'Expectation vs. Reality' },
  { name: '06 The Unfiltered Collection', slug: 'the-unfiltered-collection', label: 'The Unfiltered Collection' },
];

const PER_PAGE = 24;

export default function Memes() {
  const [memes, setMemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('');
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].slug);
  const [page, setPage] = useState(1);
  const [copyConfirmed, setCopyConfirmed] = useState(null);
  const skipLinkRef = useRef(null);

  useEffect(() => {
    fetch('/memes.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load memes data');
        return res.json();
      })
      .then((data) => {
        const valid = Array.isArray(data)
          ? data.filter((m) => m && m.slug && m.category_slug && m.filename)
          : [];
        setMemes(valid);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setPage(1);
  }, [activeCategory, filter]);

  const filteredMemes = memes.filter((m) => {
    const catMatch =
      activeCategory === 'all' || (m.category_slug || '') === activeCategory;
    const term = filter.toLowerCase();
    const textMatch =
      !term ||
      (m.slug || '').toLowerCase().includes(term) ||
      (m.alt || '').toLowerCase().includes(term) ||
      (m.caption || '').toLowerCase().includes(term) ||
      (m.filename || '').toLowerCase().includes(term);
    return catMatch && textMatch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredMemes.length / PER_PAGE));
  const paginated = filteredMemes.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const permalink = (m) => `/memes/${m.category_slug}/${m.slug}/`;

  const shareUrl = (m) => {
    const base = typeof window !== 'undefined' ? window.location.origin : '';
    return encodeURIComponent(base + permalink(m));
  };

  const shareIntent = (platform, m) => {
    const text = encodeURIComponent(m.caption);
    const url = shareUrl(m);
    switch (platform) {
      case 'facebook':
        return `https://www.facebook.com/sharer/sharer.php?u=${url}`;
      case 'x':
        return `https://x.com/intent/post?text=${text}&url=${url}`;
      case 'bluesky':
        return `https://bsky.app/intent/compose?text=${encodeURIComponent(m.caption + ' ' + window.location.origin + permalink(m))}`;
      case 'mastodon': {
        const instance =
          typeof window !== 'undefined'
            ? localStorage.getItem('loomyrah_mastodon_instance') || 'mastodon.social'
            : 'mastodon.social';
        return `https://${instance}/share?text=${encodeURIComponent(m.caption + ' ' + window.location.origin + permalink(m))}`;
      }
      default:
        return permalink(m);
    }
  };

  const copyLink = async (m) => {
    if (typeof window === 'undefined') return;
    const base = window.location.origin;
    const url = base + permalink(m);
    try {
      await navigator.clipboard.writeText(url);
      setCopyConfirmed(m.slug);
      setTimeout(() => setCopyConfirmed(null), 1500);
    } catch (e) {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopyConfirmed(m.slug);
      setTimeout(() => setCopyConfirmed(null), 1500);
    }
  };

  const randomMeme = () => {
    if (memes.length === 0 || typeof window === 'undefined') return;
    const idx = Math.floor(Math.random() * memes.length);
    const m = memes[idx];
    const base = window.location.origin;
    window.location.href = base + permalink(m);
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#050505', color: '#F3F0F8', fontFamily: 'system-ui, -apple-system, sans-serif', padding: 'clamp(1rem, 4vw, 2rem)' }}>
        <Header active="/memes" />
      <SEO
        title="Memes (Original Gallery)"
        description="Memes & satire by phoenixrizin09 — injured worker, advocate, maker of 3mpwrapr. 344 memes across 6 categories. Share freely with credit."
        image="/images/og-memes.png"
        url="/memes"
      />
        <div id="main-content" style={{ maxWidth: '100%', width: '100%', textAlign: 'center', paddingTop: '4rem' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', fontWeight: '900', marginBottom: '1rem', color: '#56328A' }}>Memes</h1>
          <p>Loading gallery...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', background: '#050505', color: '#F3F0F8', fontFamily: 'system-ui, -apple-system, sans-serif', padding: 'clamp(1rem, 4vw, 2rem)' }}>
        <Header active="/memes" />
        <div id="main-content" style={{ maxWidth: '100%', width: '100%' }}>
          <h1>Memes</h1>
          <p style={{ color: '#ff4444' }}>Error loading memes: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <MemesErrorBoundary>
    <div style={{ minHeight: '100vh', background: '#050505', color: '#F3F0F8', fontFamily: 'system-ui, -apple-system, sans-serif', padding: 'clamp(1rem, 4vw, 2rem)' }}>
      <Header active="/memes" />

      <a href="#main-content" className="skip-link" style={{ position: 'absolute', top: '-100px', left: 0, background: '#42C8C1', color: '#050505', padding: '0.75rem 1.5rem', zIndex: 10000, borderRadius: '0 0 8px 8px', textDecoration: 'none', fontWeight: 'bold' }}>
        Skip to main content
      </a>

      <div style={{ maxWidth: '100%', width: '100%' }} id="main-content">
        <h1 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', fontWeight: '900', marginBottom: '0.5rem', color: '#56328A', textAlign: 'center' }}>
          Creative Resistance
        </h1>
        <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '0.5rem', color: '#D9B66F', fontWeight: '700', textAlign: 'center' }}>
          Memes as Creative Voice & Advocacy
        </p>

        <div style={{ maxWidth: '800px', margin: '0 auto 3rem', lineHeight: 1.9, color: '#B99AEF', textAlign: 'center' }}>
          <p>Memes aren't decoration here. They're creative voice, social commentary, advocacy.</p>
          <p style={{ fontWeight: '600', marginTop: '1rem' }}>
            From funny-but-painfully-true observations to thought-provoking social commentary, creativity is a powerful way to encourage people to stop, think and look again. This is PhoenixRizin09's creative voice — unfiltered, human, and front and centre.
          </p>
        </div>

        {/* Search / filter */}
        <div style={{ maxWidth: '600px', margin: '0 auto 2rem', position: 'relative' }}>
          <label htmlFor="meme-search" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#B99AEF' }}>
            Search memes by keyword, caption, or description
          </label>
          <input
            id="meme-search"
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Search…"
            style={{ width: '100%', padding: '0.8rem 1rem', background: '#0f1a2a', border: '2px solid #56328A', borderRadius: '8px', color: '#F3F0F8', fontSize: '1rem' }}
            aria-label="Search memes"
          />
        </div>

        {/* Category filter */}
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
          <button
            onClick={() => setActiveCategory('all')}
            className={activeCategory === 'all' ? 'active' : ''}
            style={{
              padding: '0.5rem 1rem',
              background: activeCategory === 'all' ? 'rgba(86, 50, 138, 0.2)' : 'transparent',
              border: `1px solid ${activeCategory === 'all' ? '#56328A' : 'rgba(86, 50, 138, 0.3)'}`,
              borderRadius: '6px',
              color: activeCategory === 'all' ? '#D9B66F' : '#B99AEF',
              fontSize: '0.9rem',
              cursor: 'pointer',
            }}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => {
            const count = memes.filter((m) => m.category_slug === cat.slug).length;
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                style={{
                  padding: '0.5rem 1rem',
                  background: isActive ? 'rgba(86, 50, 138, 0.2)' : 'transparent',
                  border: `1px solid ${isActive ? '#56328A' : 'rgba(86, 50, 138, 0.3)'}`,
                  borderRadius: '6px',
                  color: isActive ? '#D9B66F' : '#B99AEF',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                }}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {CATEGORIES.map((cat) => {
          if (activeCategory !== 'all' && activeCategory !== cat.slug) return null;

          const catMemes = memes.filter((m) => m.category_slug === cat.slug);
          const filteredCat = filteredMemes.filter((m) => m.category_slug === cat.slug);
          const catTotalPages = Math.max(1, Math.ceil(filteredCat.length / PER_PAGE));
          const catPaginated = filteredCat.slice((page - 1) * PER_PAGE, page * PER_PAGE);

          if (catMemes.length === 0 && cat.slug !== 'the-unfiltered-collection') return null;

          const catId = `cat-${cat.slug}`;

          return (
            <section key={cat.slug} id={catId} aria-labelledby={`heading-${cat.slug}`} style={{ marginBottom: '4rem' }}>
              <h2 id={`heading-${cat.slug}`} style={{ color: '#56328A', marginTop: 0, fontSize: '1.75rem', marginBottom: '1rem' }}>
                {cat.label} ({catMemes.length})
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
                {catPaginated.map((m) => (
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
                      <a href={permalink(m)} style={{ display: 'block', position: 'absolute', inset: 0 }}>
                        <img
                              src={`/images/memes/${cat.slug}/${m.filename}`}
                              alt={m.alt}
                              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                              loading="lazy"
                              decoding="async"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                e.currentTarget.parentElement.style.background = '#0f1a2a';
                                e.currentTarget.parentElement.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#888;font-size:0.75rem">Image unavailable</div>';
                              }}
                            />
                      </a>
                    </div>
                    <div style={{ padding: '1rem' }}>
                      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem', color: '#F3F0F8' }}>{m.slug.replace(/-/g, ' ')}</h3>
                      <p style={{ fontSize: '0.85rem', color: '#B99AEF', margin: '0 0 0.75rem 0', lineHeight: 1.5 }}>{m.caption}</p>
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => copyLink(m)}
                          style={{
                            flex: 1,
                            padding: '0.4rem',
                            background: 'transparent',
                            border: '1px solid #42C8C1',
                            borderRadius: '6px',
                            color: '#42C8C1',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            title: `Copy link to ${m.slug}`,
                          }}
                        >
                          {copyConfirmed === m.slug ? 'Copied' : 'Link'}
                        </button>
                        <a
                          href={shareIntent('facebook', m)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            flex: 1,
                            padding: '0.4rem',
                            background: 'transparent',
                            border: '1px solid #42C8C1',
                            borderRadius: '6px',
                            color: '#42C8C1',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            textAlign: 'center',
                            textDecoration: 'none',
                            title: `Share on Facebook`,
                          }}
                        >
                          F
                        </a>
                        <a
                          href={shareIntent('x', m)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            flex: 1,
                            padding: '0.4rem',
                            background: 'transparent',
                            border: '1px solid #42C8C1',
                            borderRadius: '6px',
                            color: '#42C8C1',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            textAlign: 'center',
                            textDecoration: 'none',
                            title: `Share on X`,
                          }}
                        >
                          X
                        </a>
                        <a
                          href={shareIntent('bluesky', m)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            flex: 1,
                            padding: '0.4rem',
                            background: 'transparent',
                            border: '1px solid #42C8C1',
                            borderRadius: '6px',
                            color: '#42C8C1',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            textAlign: 'center',
                            textDecoration: 'none',
                            title: `Share on Bluesky`,
                          }}
                        >
                          B
                        </a>
                        <a
                          href={shareIntent('mastodon', m)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            flex: 1,
                            padding: '0.4rem',
                            background: 'transparent',
                            border: '1px solid #42C8C1',
                            borderRadius: '6px',
                            color: '#42C8C1',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            textAlign: 'center',
                            textDecoration: 'none',
                            title: `Share on Mastodon`,
                          }}
                        >
                          M
                        </a>
                        <a
                          href={`/images/memes/${cat.slug}/${m.filename}`}
                          download
                          style={{
                            flex: 1,
                            padding: '0.4rem',
                            background: 'transparent',
                            border: '1px solid #42C8C1',
                            borderRadius: '6px',
                            color: '#42C8C1',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            textAlign: 'center',
                            textDecoration: 'none',
                            title: `Download ${m.filename}`,
                          }}
                        >
                          ⬇
                        </a>
                      </div>
                      <a href={permalink(m)} style={{ display: 'block', marginTop: '0.5rem', color: '#D9B66F', textDecoration: 'none', fontSize: '0.85rem', fontWeight: '600' }}>
                        View meme →
                      </a>
                    </div>
                  </article>
                ))}
                {catPaginated.length === 0 && filter && (
                  <p style={{ gridColumn: '1 / -1', textAlign: 'center', opacity: 0.6, fontStyle: 'italic', padding: '2rem 0' }}>
                    No memes match your search.
                  </p>
                )}
                {catPaginated.length === 0 && !filter && cat.slug === 'the-unfiltered-collection' && (
                  <p style={{ gridColumn: '1 / -1', textAlign: 'center', opacity: 0.6, fontStyle: 'italic', padding: '2rem 0' }}>
                    The Unfiltered Collection is empty — pieces will appear here as they're added.
                  </p>
                )}
              </div>

              {catTotalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1px solid rgba(86, 50, 138, 0.3)', borderRadius: '6px', color: '#B99AEF', cursor: page === 1 ? 'not-allowed' : 'pointer' }}
                  >
                    Prev
                  </button>
                  <span style={{ color: '#B99AEF', fontSize: '0.9rem' }}>
                    Page {page} of {catTotalPages}
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(catTotalPages, p + 1))}
                    disabled={page === catTotalPages}
                    style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1px solid rgba(86, 50, 138, 0.3)', borderRadius: '6px', color: '#B99AEF', cursor: page === catTotalPages ? 'not-allowed' : 'pointer' }}
                  >
                    Next
                  </button>
                </div>
              )}
            </section>
          );
        })}

        <div style={{ maxWidth: '800px', margin: '0 auto 3rem', textAlign: 'center' }}>
          <button onClick={randomMeme} style={{ padding: '0.75rem 1.5rem', background: 'transparent', border: '2px solid #56328A', borderRadius: '8px', color: '#56328A', fontSize: '1rem', cursor: 'pointer', fontWeight: 'bold' }}>
            🎲 Random Meme
          </button>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(86, 50, 138, 0.2)', borderRadius: '15px', textAlign: 'left' }}>
          <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.7, marginBottom: '1rem' }}>
            Memes by phoenixrizin09 — injured worker, advocate, maker of 3mpwrApp. Share freely with credit.
          </p>
          <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.7, marginBottom: '0' }}>
            Personal stories and lived experiences · Articles and opinion pieces · Interview and guest suggestions · Research and resource recommendations · Creative work and awareness graphics · Accessibility feedback · Collaboration proposals.
          </p>
          <p style={{ fontSize: '0.9rem', opacity: 0.85, marginTop: '1rem', marginBottom: '0' }}>
            Please do not submit confidential personal information, medical records or identifying details about another person without appropriate permission.
          </p>
        </div>
      </div>
    </div>
    </MemesErrorBoundary>
  );
}
