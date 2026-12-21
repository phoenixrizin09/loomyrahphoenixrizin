import Link from 'next/link';
import Header from '../components/Header';

export default function TheObservatory() {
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
        <Header active="/the-observatory" />

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>🔭</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            color: '#56328A'
          }}>
            The Observatory
          </h1>
          <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '1rem', color: '#56328A', fontWeight: '700' }}>
            The All-Seeing Eye — Watchful Perspective
          </p>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto 3rem',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p>The Observatory is LOOMYRAH's research, information and accountability space.</p>
          <p>It explores public information, legislation, policies, institutional practices, documented concerns and issues affecting individuals and communities.</p>
          <p style={{ fontWeight: '600', marginTop: '1rem' }}>
            We believe informed perspectives begin with access to reliable information and the willingness to examine it.
          </p>
        </div>

        <h2 style={{ color: '#56328A', marginTop: 0, fontSize: '1.75rem', marginBottom: '1.5rem' }}>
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
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#56328A', fontSize: '1.1rem' }}>Public Information</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Accessible information, official documents, reports and public records.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#56328A', fontSize: '1.1rem' }}>Policy & Legislative Watch</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Developments in legislation, regulations, public policy and decisions affecting people's rights and well-being.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#56328A', fontSize: '1.1rem' }}>Institutional Accountability</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Examining transparency, public responsibilities, documented failures and institutional practices.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#56328A', fontSize: '1.1rem' }}>Research & Statistics</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Relevant studies, statistics, findings and information that help put social issues into context.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#56328A', fontSize: '1.1rem' }}>Fact Checking & Context</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Examining claims, checking sources and separating documented information from speculation or opinion.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#56328A', fontSize: '1.1rem' }}>Accountability Reports</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Carefully documented explorations of issues that deserve public attention.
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
          <h2 style={{ color: '#56328A', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            Our Research Principles
          </h2>
          <p style={{ marginBottom: '0.75rem' }}>
            We distinguish facts from allegations, personal experiences, commentary and analysis.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            We link to primary sources whenever possible.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            We identify uncertainty and correct mistakes when they are discovered.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            We do not confuse criticism with proof of wrongdoing.
          </p>
          <p style={{ marginBottom: '0.75rem' }}>
            We believe accountability requires evidence, transparency and fairness.
          </p>
          <p style={{ marginBottom: '0', fontWeight: '600' }}>
            Question authority. Examine the evidence. Follow the facts.
          </p>
        </div>
      </div>
    </div>
  );
}
