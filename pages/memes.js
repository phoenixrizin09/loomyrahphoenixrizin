import Link from 'next/link';
import Header from '../components/Header';

export default function Memes() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem'
      }} id="main-content">
        <Header active="/memes" />

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>🖼️</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            color: '#56328A'
          }}>
            Original Meme Gallery
          </h1>
          <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '1rem', color: '#56328A', fontWeight: '700' }}>
            Injured Workers Unite — Creative History
          </p>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto 3rem',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p>This gallery is preserved as part of LOOMYRAH's creative history — not replaced, not forgotten.</p>
          <p>It shows how PhoenixRizin09's voice and advocacy evolved, from the early days of Injured Workers Unite through to the broader LOOMYRAH platform. Each meme is a marker of a moment — an injustice witnessed, a stigma challenged, a truth that needed to be spoken.</p>
          <p style={{ fontWeight: '600', marginTop: '1rem' }}>
            These memes were personally created over the years — part of creative resistance as a disabled injured worker and advocate. They speak to the injustice, the resilience, and the humour of navigating systems that weren't built for us.
          </p>
        </div>

        <h2 style={{ color: '#56328A', marginTop: 0, fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          Original Gallery
        </h2>
        <div id="meme-gallery" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          {/* Original meme images go here — user provides */}
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', opacity: 0.6, fontStyle: 'italic', padding: '3rem 0' }}>
            Original meme images will appear here. Images from the Injured Workers Unite era are preserved as creative history.
          </p>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '2rem',
          background: 'rgba(0,0,0,0.2)',
          border: '1px solid rgba(86, 50, 138, 0.2)',
          borderRadius: '15px',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <h2 style={{ color: '#56328A', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            About This Gallery
          </h2>
          <p style={{ marginBottom: '0.75rem' }}>
            These are memes personally created over the years — part of creative resistance as a disabled injured worker and advocate.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            Want to use or share a meme? Reach out via the Contact page. Attribution appreciated.
          </p>
          <p style={{ marginBottom: '0', fontStyle: 'italic' }}>
            Preserved as creative history. The voice continues in LOOMYRAH's Creative Resistance.
          </p>
        </div>
      </div>
    </div>
  );
}
