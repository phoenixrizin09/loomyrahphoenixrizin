import Link from 'next/link';
import Header from '../components/Header';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #050505 0%, #001a1a 50%, #050505 100%)',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: 'clamp(0.5rem, 2vw, 1rem)',
        textAlign: 'center'
      }} id="main-content">
        <Header active="/" />

        <h1 style={{
          fontSize: 'clamp(2.5rem, 8vw, 5rem)',
          fontWeight: '900',
          marginBottom: '1rem',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          LOOMYRAH
        </h1>

        <p style={{
          fontSize: 'clamp(1.25rem, 4vw, 2rem)',
          fontWeight: '700',
          marginBottom: '0.5rem',
          color: '#B99AEF',
          textShadow: '0 0 10px rgba(86, 50, 138, 0.4)'
        }}>
          A Universe Beyond the Expected.
        </p>

        <p style={{
          fontSize: 'clamp(1rem, 3vw, 1.5rem)',
          marginBottom: '3rem',
          opacity: 0.9,
          lineHeight: 1.8,
          fontWeight: '600'
        }}>
          Illuminate Truth. Challenge Power. Break Stigmas. Empower Humanity.
        </p>

        <p style={{
          fontSize: 'clamp(1rem, 3vw, 1.25rem)',
          maxWidth: '800px',
          margin: '0 auto 3rem',
          lineHeight: 1.9,
          opacity: 0.9,
          fontStyle: 'italic'
        }}>
          LOOMYRAH is an independent platform exploring uncomfortable truths, breaking stigmas, challenging systemic injustice, amplifying overlooked voices and promoting compassion, justice, accessibility and accountability.
        </p>

        {/* Two Signatures */}
        <div style={{
          marginTop: '3rem',
          marginBottom: '4rem',
          padding: '2.5rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(86, 50, 138, 0.2)',
          borderRadius: '20px',
          maxWidth: '100%',
          textAlign: 'left'
        }}>
          <h2 style={{
            marginBottom: '1.5rem',
            fontSize: '1.75rem',
            color: '#D9B66F',
            textAlign: 'center'
          }}>
            Two Recognizable Signatures
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            <div style={{
              padding: '1.5rem',
              background: 'rgba(255, 68, 0, 0.1)',
              border: '1px solid rgba(255, 68, 0, 0.3)',
              borderRadius: '12px',
              textAlign: 'left'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔥</div>
              <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.3rem' }}>PhoenixRizin09's Creative Voice</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
                Memes, satire, art and creative resistance that make people stop and think. Personal expression as advocacy — honest, unfiltered, human.
              </p>
            </div>
            <div style={{
              padding: '1.5rem',
              background: 'rgba(66, 200, 193, 0.1)',
              border: '1px solid rgba(66, 200, 193, 0.3)',
              borderRadius: '12px',
              textAlign: 'left'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👁️</div>
              <h3 style={{ marginBottom: '0.5rem', color: '#42C8C1', fontSize: '1.3rem' }}>The All-Seeing Eye's Watchful Perspective</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
                Research, evidence and institutional scrutiny that make people look closer. Accountability through documentation, transparency and questions that won't go away.
              </p>
            </div>
          </div>
          <p style={{ marginTop: '1.5rem', textAlign: 'center', opacity: 0.9, fontStyle: 'italic' }}>
            One makes people stop and think. The other makes people look closer. Together, they are LOOMYRAH.
          </p>
        </div>

        {/* Creative Resistance Front and Centre */}
        <div style={{
          marginTop: '2rem',
          marginBottom: '4rem',
          padding: '2.5rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255, 68, 0, 0.2)',
          borderRadius: '20px',
          maxWidth: '100%',
          textAlign: 'left'
        }}>
          <h2 style={{
            marginBottom: '1rem',
            fontSize: '1.75rem',
            color: '#D9B66F',
            textAlign: 'center'
          }}>
            🎨 Creative Resistance — Front and Centre
          </h2>
          <p style={{
            marginBottom: '0.5rem',
            fontSize: '1.1rem',
            opacity: 0.9,
            textAlign: 'center'
          }}>
            Memes aren't decoration here. They're creative voice, social commentary, advocacy.
          </p>
          <p style={{
            marginBottom: '1.5rem',
            fontSize: '0.95rem',
            opacity: 0.85,
            lineHeight: 1.7,
            textAlign: 'center'
          }}>
            Humour can challenge assumptions. Satire can expose contradictions. Art can communicate what ordinary words struggle to capture. This is PhoenixRizin09's creative voice — unfiltered, human, and central to everything LOOMYRAH does.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '1rem' }}>
            <a href="/creative-resistance" style={{
              padding: '0.85rem 1.75rem',
              background: 'linear-gradient(135deg, #56328A 0%, #42C8C1 100%)',
              border: '2px solid #56328A',
              borderRadius: '8px',
              color: '#000000',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '1rem',
              transition: 'all 0.2s'
            }}>
              🎨 Explore Creative Resistance
            </a>
            <a href="/memes" style={{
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
              🖼️ Original Meme Gallery
            </a>
          </div>
        </div>

        {/* Three Pillars */}
        <div style={{
          marginTop: '2rem',
          padding: '2rem',
          background: 'rgba(0,0,0,0.2)',
          borderRadius: '20px',
          maxWidth: '900px',
          backdropFilter: 'blur(10px)',
          textAlign: 'left'
        }}>
          <h2 style={{
            marginBottom: '2rem',
            fontSize: '1.75rem',
            color: '#B99AEF',
            textAlign: 'center'
          }}>
            Three Pillars
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            <div style={{
              padding: '1.5rem',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255, 68, 0, 0.2)',
              borderRadius: '12px',
              transition: 'all 0.2s'
            }}>
              <h3 style={{ marginBottom: '0.5rem', color: '#D9B66F', fontSize: '1.2rem' }}>Creative Resistance</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
                Memes, satire, art and creative commentary that challenge the status quo. PhoenixRizin09's creative voice — front and centre.
              </p>
            </div>
            <div style={{
              padding: '1.5rem',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(66, 200, 193, 0.2)',
              borderRadius: '12px',
              transition: 'all 0.2s'
            }}>
              <h3 style={{ marginBottom: '0.5rem', color: '#42C8C1', fontSize: '1.2rem' }}>Articles, Commentary & Investigations</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
                Written explorations, research-based commentary and documented investigations. The All-Seeing Eye's watchful perspective — looking closer at uncomfortable truths.
              </p>
            </div>
            <div style={{
              padding: '1.5rem',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(185, 154, 239, 0.2)',
              borderRadius: '12px',
              transition: 'all 0.2s'
            }}>
              <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.2rem' }}>The Change Lab</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
                Resources, advocacy, accessibility and practical action. Turning awareness into understanding, and understanding into change.
              </p>
            </div>
          </div>
        </div>

      <SEO
        title="Home — LOOMYRAH"
        description="LOOMYRAH is an independent platform exploring uncomfortable truths, breaking stigmas, challenging systemic injustice, amplifying overlooked voices and promoting compassion, justice, accessibility and accountability."
        image="/images/og-home.png"
        url="/"
      />

        <div style={{
          marginTop: '4rem',
          padding: '2rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(66, 200, 193, 0.2)',
          borderRadius: '20px',
          maxWidth: '100%',
          backdropFilter: 'blur(10px)',
          textAlign: 'center'
        }}>
          <h3 style={{ marginBottom: '1rem', color: '#B99AEF', fontSize: '1.5rem' }}>
            You Don't Have to Agree with Everything.
          </h3>
          <p style={{ fontSize: '1.1rem', opacity: 0.9, lineHeight: 1.8, marginBottom: '1.5rem' }}>
            You do have to be willing to think, question, listen and consider perspectives beyond your own.
          </p>
          <p style={{ fontSize: '1.1rem', opacity: 0.9, lineHeight: 1.8 }}>
            Explore the perspectives. Question the narratives. Discover the uncomfortable truths.<br />
            Welcome to LOOMYRAH.
          </p>
        </div>

        <div style={{
          marginTop: '4rem',
          padding: '2rem',
          background: 'rgba(0,0,0,0.2)',
          borderRadius: '20px',
          maxWidth: '100%',
          backdropFilter: 'blur(10px)',
          textAlign: 'center'
        }}>
          <p><strong>3mpwrapp User Bases:</strong> Injured Workers • Persons with Disabilities • Indigenous Peoples • Families • Veterans • Seniors • The Public • Allies • Advocates • Creative Resistance</p>
          <p>This site is affiliated with 3mpwrapp, a sister project focused on justice workflow tools for injured workers and persons with disabilities.</p>
        </div>
      </div>
    </div>
  );
}
