import Link from 'next/link';
import Header from '../components/Header';
import SEO from '../components/SEO';

export default function TheDispatches() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }} id="main-content">
      <Header active="/the-dispatches" />
      <SEO
        title="The Dispatches"
        description="The Dispatches — articles, perspectives, commentary. Observations, investigations, ideas and conversations."
        image="/images/og-dispatches.png"
        url="/the-dispatches"
      />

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

        <h2 style={{ color: '#D9B66F', marginTop: '3rem', fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          🎯 Investigations — Target Tracking
        </h2>
        <p style={{ color: '#B99AEF', lineHeight: 1.7, marginBottom: '1.5rem', textAlign: 'left' }}>
          Merged from Target Acquisition — institutions and actors tracked for accountability across all user bases.
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(217, 182, 111, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Insurance Companies</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Manulife Financial, Sun Life — claim denial rates, offshore assessment centers, algorithmic bias.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(217, 182, 111, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Government Agencies</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              WSIB Ontario, ODSP — denial rate spikes, adjudicator conflicts, eligibility tightening.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(217, 182, 111, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Corporations</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Amazon Canada, Uber/Lyft — injury rates, union busting, worker classification violations.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(217, 182, 111, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.1rem' }}>Politicians</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Ontario Premier — ODSP cuts, WSIB board appointments, corporate donor influence.
            </p>
          </div>
        </div>

        <h2 style={{ color: '#D9B66F', marginTop: '2rem', fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          📝 Recent Articles
        </h2>
        <p style={{ color: '#B99AEF', lineHeight: 1.7, marginBottom: '1.5rem', textAlign: 'left' }}>
          Merged from the Blog page — personal reflections, advocacy notes, and field reports.
        </p>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <Link href="/blog/denial-not-strategy" style={{
                fontSize: '1.4rem',
                fontWeight: '800',
                color: '#D9B66F',
                textDecoration: 'none',
                display: 'block',
              }}>
                Denial Is Not a Strategy
              </Link>
              <span style={{ fontSize: '0.8rem', color: '#888', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                Dec 12, 2026
              </span>
            </div>
            <p style={{ color: '#B99AEF', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
              Why WSIB claim denials spike in winter and what injured workers can do about it. Pattern recognition from 847 affected workers.
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <Link href="/blog/flywheel-effect" style={{
                fontSize: '1.4rem',
                fontWeight: '800',
                color: '#D9B66F',
                textDecoration: 'none',
                display: 'block',
              }}>
                The Flywheel Effect
              </Link>
              <span style={{ fontSize: '0.8rem', color: '#888', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                Dec 10, 2026
              </span>
            </div>
            <p style={{ color: '#B99AEF', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
              How flywheels compound across every user base — injured workers, disability advocates, seniors, and creative resistance.
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <Link href="/blog/memes-my-rules" style={{
                fontSize: '1.4rem',
                fontWeight: '800',
                color: '#D9B66F',
                textDecoration: 'none',
                display: 'block',
              }}>
                My Memes, My Rules
              </Link>
              <span style={{ fontSize: '0.8rem', color: '#888', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                Dec 8, 2026
              </span>
            </div>
            <p style={{ color: '#B99AEF', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
              Why I create my own memes. Personal creative resistance spanning every user base.
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <Link href="/blog/bill-105" style={{
                fontSize: '1.4rem',
                fontWeight: '800',
                color: '#D9B66F',
                textDecoration: 'none',
                display: 'block',
              }}>
                Bill 105: Chronic Stress & the Workplace
              </Link>
              <span style={{ fontSize: '0.8rem', color: '#888', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                Dec 5, 2026
              </span>
            </div>
            <p style={{ color: '#B99AEF', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
              Ontario legislation addressing chronic stress and mental health at work. What it means for injured workers and disability advocates.
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid #333',
            borderRadius: '15px',
            padding: '1.5rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <Link href="/blog/introducing-phoenixrizin-revamped" style={{
                fontSize: '1.4rem',
                fontWeight: '800',
                color: '#D9B66F',
                textDecoration: 'none',
                display: 'block',
              }}>
                Introducing phoenixrizin revamped: LOOMYRAH, memes, creativity
              </Link>
              <span style={{ fontSize: '0.8rem', color: '#888', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                Dec 21, 2026
              </span>
            </div>
            <p style={{ color: '#B99AEF', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
              A new chapter. LOOMYRAH is born from injured worker activism, creative resistance, and the refusal to let systems define our stories.
            </p>
          </div>
        </div>
      </div>
  );
}
