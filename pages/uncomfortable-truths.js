import Link from 'next/link';
import Header from '../components/Header';
import SEO from '../components/SEO';

export default function UncomfortableTruths() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }} id="main-content">
      <Header active="/uncomfortable-truths" />
      <SEO
        title="Uncomfortable Truths"
        description="Uncomfortable Truths — exploring overlooked realities and difficult subjects."
        image="/images/og-uncomfortable-truths.png"
        url="/uncomfortable-truths"
      />

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>⚠️</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            color: '#D9B66F'
          }}>
            Uncomfortable Truths
          </h1>
          <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '1rem', color: '#D9B66F', fontWeight: '700' }}>
            Just Because We Don't Talk About It Doesn't Mean It Isn't Happening.
          </p>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto 3rem',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p>Some realities are ignored because they are uncomfortable.</p>
          <p>Some experiences are dismissed because they challenge assumptions.</p>
          <p>Some people are silenced because their stories expose problems that others would rather not acknowledge.</p>
          <p>Some stigmas survive because society keeps repeating the same narratives without questioning them.</p>
          <p style={{ fontWeight: '600', marginTop: '1rem' }}>
            At LOOMYRAH, we believe difficult subjects deserve thoughtful, honest and informed conversations. We explore the issues that affect people, communities and society — including the realities that are inconvenient, controversial, misunderstood or overlooked.
          </p>
        </div>

        <h2 style={{ color: '#D9B66F', marginTop: 0, fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          Topics We Explore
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
            border: '1px solid rgba(255, 68, 68, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Disability & Ableism</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Invisible disabilities, accessibility barriers, assumptions about capability, discrimination and the stigma surrounding disability.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255, 68, 68, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Mental Health & Stigma</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Misunderstanding, shame, isolation, trauma, social expectations and the importance of compassionate support.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255, 68, 68, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Poverty & Social Inequality</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              The realities of financial hardship, poverty stigma, systemic barriers, social exclusion and the assumptions placed on people experiencing hardship.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255, 68, 68, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Workplace Injustice</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Workplace discrimination, occupational injury, exploitation, retaliation, accessibility and workers' rights.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255, 68, 68, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Healthcare & Access</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Barriers to treatment, healthcare inequality, patient experiences, accessibility and systemic challenges.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255, 68, 68, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Ageism & Vulnerability</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              The treatment of seniors, independence, dignity, neglect, accessibility and social assumptions.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255, 68, 68, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Institutional Accountability</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Transparency, public responsibility, institutional conduct, policy failures and the consequences of unchecked power.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255, 68, 68, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Discrimination & Human Rights</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Prejudice, systemic inequality, exclusion, stigma and the protection of human dignity.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255, 68, 68, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Social Conditioning</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              The beliefs, expectations and narratives society teaches people to accept without question.
            </p>
          </div>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '2rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255, 68, 68, 0.2)',
          borderRadius: '15px',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <h2 style={{ color: '#D9B66F', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
            Our Approach
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            We encourage informed discussion, critical thinking, evidence-based exploration and respect for lived experiences.
          </p>
          <p style={{ marginBottom: '1rem' }}>
            We recognize that challenging stigma requires more than pointing out what is wrong. It requires understanding the people affected, examining the systems involved and considering how things can improve.
          </p>
          <p style={{ marginBottom: '0', fontWeight: '600' }}>
            Uncomfortable truths deserve room to be heard.
          </p>
        </div>
      </div>
  );
}
