import Link from 'next/link';
import Header from '../components/Header';
import SEO from '../components/SEO';

export default function Community() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }} id="main-content">
      <Header active="/community" />
      <SEO
        title="Community"
        description="The LOOMYRAH Community — different minds, shared humanity. Get involved, share your experience, participate in advocacy."
        image="/images/og-community.png"
        url="/community"
      />

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>🤝</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            color: '#B99AEF'
          }}>
            The LOOMYRAH Community
          </h1>
          <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '1rem', color: '#B99AEF', fontWeight: '700' }}>
            Different Minds. Shared Humanity.
          </p>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto 3rem',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p>LOOMYRAH welcomes people who are curious, compassionate, independent-minded and interested in creating a more informed and inclusive world.</p>
          <p>You don't need to agree with every perspective to participate.</p>
          <p>You don't need to have all the answers.</p>
          <p style={{ fontWeight: '600', marginTop: '1rem' }}>
            You simply need to be willing to listen, think critically, respect human dignity and engage constructively.
          </p>
        </div>

        <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          Get Involved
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
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Share a personal experience.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Suggest a topic for discussion.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Contribute an article or perspective.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Participate in an interview.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Share creative work.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Suggest resources and organizations.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Participate in advocacy initiatives.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Help bring overlooked issues into the conversation.
            </p>
          </div>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '2rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(66, 200, 193, 0.2)',
          borderRadius: '15px',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            Community Principles
          </h2>
          <p style={{ marginBottom: '0.75rem' }}>
            Respect different perspectives.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            Challenge ideas without attacking people.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            Do not discriminate, harass, threaten or intimidate.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            Protect personal privacy.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            Respect consent and lived experiences.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            Support discussions with credible information when making factual claims.
          </p>
          <p style={{ marginBottom: '0' }}>
            We welcome disagreement. We do not welcome abuse.
          </p>
          <p style={{ marginTop: '1.5rem', marginBottom: '0', fontWeight: '600' }}>
            A stronger world begins when more voices have room to participate.
          </p>
        </div>
      </div>
  );
}
