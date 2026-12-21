import Link from 'next/link';
import Header from '../components/Header';

export default function TheDispatches() {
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
        <Header active="/the-dispatches" />

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>📰</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            color: '#D9B66F'
          }}>
            The Dispatches
          </h1>
          <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '1rem', color: '#D9B66F', fontWeight: '700' }}>
            Articles, Commentary & Investigations
          </p>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto 3rem',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p>The Dispatches is LOOMYRAH's editorial space for articles, reflections, research-based commentary and discussions.</p>
          <p>It explores subjects that shape our lives, communities and society.</p>
        </div>

        <h2 style={{ color: '#D9B66F', marginTop: 0, fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          Regular Series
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
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Things Nobody Talks About</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Exploring overlooked realities and difficult subjects.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Read Between the Lines</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Looking beyond headlines, statements and accepted narratives.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>The Accountability Files</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Examining documented institutional practices, public responsibilities and transparency.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Stigma Exposed</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Challenging stereotypes and misconceptions.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Beyond the Headlines</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Exploring the context and human impact behind current issues.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>The Perspective Shift</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Considering alternative viewpoints and challenging assumptions.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Reality Check</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Comparing promises, policies and public narratives with documented outcomes.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Voices That Matter</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Sharing lived experiences and perspectives that deserve attention.
            </p>
          </div>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '2rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(245, 158, 11, 0.2)',
          borderRadius: '15px',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p>The Dispatches encourages readers to question, explore and think critically.</p>
          <p style={{ marginBottom: '0', fontWeight: '600' }}>
            We aim to inform, not dictate what people must believe.
          </p>
        </div>
      </div>
    </div>
  );
}
