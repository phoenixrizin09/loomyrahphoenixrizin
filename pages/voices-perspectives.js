import Link from 'next/link';
import Header from '../components/Header';
import SEO from '../components/SEO';

export default function VoicesPerspectives() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }} id="main-content">
      <Header active="/voices-perspectives" />
      <SEO
        title="Voices & Perspectives"
        description="Voices & Perspectives — lived experiences & conversations. Community voices, interviews, different perspectives."
        image="/images/og-voices.png"
        url="/voices-perspectives"
      />

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>🗣️</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            color: '#42C8C1'
          }}>
            Voices & Perspectives
          </h1>
          <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '1rem', color: '#42C8C1', fontWeight: '700' }}>
            Lived Experiences & Conversations
          </p>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto 3rem',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p>People experience the world differently.</p>
          <p>Behind statistics are individuals. Behind policies are real consequences. Behind social issues are experiences that cannot always be understood from the outside.</p>
          <p>Voices & Perspectives is dedicated to sharing lived experiences, conversations, interviews and viewpoints that broaden understanding.</p>
          <p style={{ fontWeight: '600', marginTop: '1rem' }}>
            We welcome thoughtful discussion and recognize the value of hearing from people with different backgrounds, experiences and perspectives.
          </p>
        </div>

        <h2 style={{ color: '#42C8C1', marginTop: 0, fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          Featured Content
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
            border: '1px solid rgba(57, 255, 20, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#42C8C1', fontSize: '1.1rem' }}>Lived Experiences</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Personal stories about challenges, resilience, injustice, inclusion and change.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(57, 255, 20, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#42C8C1', fontSize: '1.1rem' }}>Interviews</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Conversations with advocates, community members, professionals, creators and people with experiences worth sharing.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(57, 255, 20, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#42C8C1', fontSize: '1.1rem' }}>Community Voices</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Contributions that bring overlooked experiences into the conversation.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(57, 255, 20, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#42C8C1', fontSize: '1.1rem' }}>Different Perspectives</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Exploring subjects through multiple viewpoints and encouraging critical thought.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(57, 255, 20, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#42C8C1', fontSize: '1.1rem' }}>Conversations That Matter</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Discussions about issues that deserve more attention.
            </p>
          </div>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '2rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(57, 255, 20, 0.2)',
          borderRadius: '15px',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <h2 style={{ color: '#42C8C1', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            Our Commitment
          </h2>
          <p style={{ marginBottom: '0.75rem' }}>
            Participation should be voluntary and informed.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            Contributors should understand how their stories may be shared.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            Privacy, dignity, accessibility and consent matter.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            We welcome respectful disagreement and do not require everyone to share the same opinion.
          </p>
          <p style={{ marginBottom: '0', fontWeight: '600' }}>
            Different voices. Shared humanity.
          </p>
        </div>
      </div>
  );
}
