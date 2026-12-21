import Link from 'next/link';
import Header from '../components/Header';
import SEO from '../components/SEO';

export default function CreativeResistance() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }} id="main-content">
      <Header active="/creative-resistance" />
      <SEO
        title="Creative Resistance"
        description="Creative Resistance — memes, satire, art and social commentary. PhoenixRizin09's creative voice as advocacy."
        image="/images/og-creative-resistance.png"
        url="/creative-resistance"
      />

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>🎨</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            color: '#D9B66F'
          }}>
            Creative Resistance
          </h1>
          <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '1rem', color: '#D9B66F', fontWeight: '700' }}>
            Memes as Creative Voice & Advocacy
          </p>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto 3rem',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p>Memes aren't decoration here. They're creative voice, social commentary, advocacy.</p>
          <p>Humour can challenge assumptions. Satire can expose contradictions. Art can communicate experiences that ordinary words struggle to capture.</p>
          <p>Creative Resistance is LOOMYRAH's space for memes, illustrations, social commentary, awareness graphics and unconventional forms of expression.</p>
          <p style={{ fontWeight: '600', marginTop: '1rem' }}>
            From funny-but-painfully-true observations to thought-provoking social commentary, creativity is a powerful way to encourage people to stop, think and look again. This is PhoenixRizin09's creative voice — unfiltered, human, and front and centre.
          </p>
        </div>

        <h2 style={{ color: '#D9B66F', marginTop: 0, fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          What You'll Find
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(217, 182, 111, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Memes & Satire</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Humour, irony and relatable commentary about society and everyday realities. Creative voice that makes people stop and think.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(217, 182, 111, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Social Commentary</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Creative observations about current issues, social expectations and institutional behaviour.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(217, 182, 111, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Stigma-Busting Graphics</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Visual messages challenging stereotypes, prejudice and misconceptions.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(217, 182, 111, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Advocacy Art</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Creative work promoting awareness, dignity, accessibility and human rights.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(217, 182, 111, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Expectation vs. Reality</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              The gap between what society promises and what people actually experience.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(217, 182, 111, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>The Unfiltered Collection</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Creative pieces that question, provoke thought and challenge comfortable narratives.
            </p>
          </div>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto 3rem',
          padding: '2rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(217, 182, 111, 0.2)',
          borderRadius: '15px',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p style={{ marginBottom: '0.75rem' }}>
            Humour does not make an issue less serious.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            Sometimes it makes the truth harder to ignore.
          </p>
          <p style={{ marginBottom: '0', fontWeight: '600' }}>
            Think differently. Laugh when necessary. Question everything.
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
          <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            🖼️ Original Meme Gallery — Injured Workers Unite
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            Before LOOMYRAH, there was Injured Workers Unite — the original home of PhoenixRizin09's memes and creative resistance. That gallery is preserved here as creative history. It shows how the voice and advocacy evolved, one meme at a time.
          </p>
          <a href="/memes" style={{
            display: 'inline-block',
            padding: '0.85rem 1.75rem',
            background: 'transparent',
            border: '2px solid rgba(86, 50, 138, 0.3)',
            borderRadius: '8px',
            color: '#B99AEF',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1rem',
            transition: 'all 0.2s'
          }}>
            Visit Original Meme Gallery →
          </a>
        </div>
      </div>
  );
}
