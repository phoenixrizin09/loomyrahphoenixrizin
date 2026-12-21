import Link from 'next/link';
import Header from '../components/Header';
import SEO from '../components/SEO';

export default function TheObservatory() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }} id="main-content">
      <Header active="/the-observatory" />
      <SEO
        title="The Observatory"
        description="The Observatory — research & accountability. Legislative watch, WSIB reform, institutional scrutiny."
        image="/images/og-observatory.png"
        url="/the-observatory"
      />

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>🔭</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            color: '#B99AEF'
          }}>
            The Observatory
          </h1>
          <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '1rem', color: '#B99AEF', fontWeight: '700' }}>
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

        <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.75rem', marginBottom: '1.5rem' }}>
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
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Public Information</h3>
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
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Policy & Legislative Watch</h3>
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
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Institutional Accountability</h3>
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
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Research & Statistics</h3>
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
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Fact Checking & Context</h3>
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
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Accountability Reports</h3>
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
          <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.5rem', marginBottom: '1rem' }}>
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

        <h2 style={{ color: '#B99AEF', marginTop: '3rem', fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          📋 Legislative Watch — Tracked Bills & Policy
        </h2>
        <p style={{ color: '#B99AEF', lineHeight: 1.7, marginBottom: '1.5rem', textAlign: 'left' }}>
          Merged from the Bills page — legislation and policy developments affecting people's rights and well-being across all user bases.
        </p>
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid #333',
          borderRadius: '15px',
          padding: '1.5rem',
          marginBottom: '2rem',
          overflowX: 'auto'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '2px solid #56328A' }}>
                <th style={{ padding: '1rem', color: '#B99AEF' }}>Bill / Policy</th>
                <th style={{ padding: '1rem', color: '#B99AEF' }}>Status</th>
                <th style={{ padding: '1rem', color: '#B99AEF' }}>User Bases Affected</th>
                <th style={{ padding: '1rem', color: '#B99AEF' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', color: '#fff', fontWeight: 'bold' }}>Bill 105</td>
                <td style={{ padding: '1rem', color: '#ff8844' }}>Active</td>
                <td style={{ padding: '1rem', color: '#ccc' }}>Injured Workers • Disability Advocates • Seniors</td>
                <td style={{ padding: '1rem', color: '#B99AEF' }}>Contact MPP →</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', color: '#fff', fontWeight: 'bold' }}>WSIB Claim Denial Policy</td>
                <td style={{ padding: '1rem', color: '#D9B66F' }}>Critical</td>
                <td style={{ padding: '1rem', color: '#ccc' }}>Injured Workers • WSIB Claimants</td>
                <td style={{ padding: '1rem', color: '#B99AEF' }}>File Appeal →</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', color: '#fff', fontWeight: 'bold' }}>ODSP Eligibility Changes</td>
                <td style={{ padding: '1rem', color: '#ff8844' }}>Monitoring</td>
                <td style={{ padding: '1rem', color: '#ccc' }}>Disability Advocates • Seniors</td>
                <td style={{ padding: '1rem', color: '#B99AEF' }}>Ombudsman →</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', color: '#fff', fontWeight: 'bold' }}>WSIAT Appeal Timelines</td>
                <td style={{ padding: '1rem', color: '#ff8844' }}>Warning</td>
                <td style={{ padding: '1rem', color: '#ccc' }}>Injured Workers</td>
                <td style={{ padding: '1rem', color: '#B99AEF' }}>Legal Prep →</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.2rem', marginBottom: '0.5rem' }}>
          Bill 105 — Chronic Stress & the Workplace
        </h3>
        <p style={{ color: '#B99AEF', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1rem' }}>
          Ontario legislation addressing chronic stress and mental health in the workplace. Affects injured workers and disability advocates across all user bases.
        </p>

        <h3 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.2rem', marginBottom: '0.5rem' }}>
          WSIB Reform
        </h3>
        <p style={{ color: '#B99AEF', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1rem' }}>
          Workers' Compensation changes affecting claim approvals, denial rates, and appeal processes. Core to injured worker user base.
        </p>

        <h3 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.2rem', marginBottom: '0' }}>
          Disability Benefits
        </h3>
        <p style={{ color: '#B99AEF', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '0' }}>
          ODSP and disability support program changes. Affects disability advocates and seniors.
        </p>
      </div>
  );
}
