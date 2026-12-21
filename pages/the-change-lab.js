import Link from 'next/link';
import Header from '../components/Header';
import SEO from '../components/SEO';

export default function TheChangeLab() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }} id="main-content">
      <Header active="/the-change-lab" />
      <SEO
        title="The Change Lab"
        description="The Change Lab — advocacy, accessibility, resources. Human rights, workers' rights, disability resources, advocacy toolkit."
        image="/images/og-change-lab.png"
        url="/the-change-lab"
      />

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>🧪</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            color: '#B99AEF'
          }}>
            The Change Lab
          </h1>
          <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '1rem', color: '#B99AEF', fontWeight: '700' }}>
            Advocacy, Accessibility & Resources
          </p>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto 3rem',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p>The Change Lab is LOOMYRAH's practical resource and advocacy space.</p>
          <p>It brings together information, tools, organizations and opportunities that can help people understand their rights, navigate challenges and participate in meaningful change.</p>
        </div>

        <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          Explore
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
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Human Rights & Advocacy</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Information and resources related to human rights, equality and advocacy.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Accessibility & Inclusion</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Resources, accessibility guidance and information about removing barriers.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Workers' Rights</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Information about workplace rights, occupational health and safety and injured worker support.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Disability Resources</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Information and organizations supporting persons with disabilities.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Community Support</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Organizations, initiatives and services that help individuals and communities.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Advocacy Toolkit</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Practical information for writing representatives, raising concerns, organizing campaigns and participating in civic engagement.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>Campaigns & Initiatives</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Awareness campaigns, community actions and opportunities to support change.
            </p>
          </div>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '2rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(168, 85, 247, 0.2)',
          borderRadius: '15px',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p style={{ marginBottom: '0', fontSize: '0.9rem', opacity: 0.8 }}>
            Resources are provided for informational and educational purposes. Readers should verify current eligibility, legal requirements and service information with the relevant organizations.
          </p>
        </div>

        <h2 style={{ color: '#B99AEF', marginTop: '3rem', fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          📋 Advocacy Toolkit — Ready-to-Use Documents
        </h2>
        <p style={{ color: '#B99AEF', lineHeight: 1.7, marginBottom: '1.5rem', textAlign: 'left' }}>
          Merged from the Templates page — ready-to-use advocacy documents for injured workers, disability advocates, and all user bases.
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.1rem', marginBottom: '0.5rem' }}>📋 FOI Request Template</h3>
            <p style={{ color: '#B99AEF', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
              Freedom of Information request template for WSIB, WSIAT, ODSP, and other government agencies.
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.1rem', marginBottom: '0.5rem' }}>⚖️ Ombudsman Complaint</h3>
            <p style={{ color: '#B99AEF', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
              Complaint template for Ombudsman filings across all user bases — injured workers, disability, seniors, and more.
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.1rem', marginBottom: '0.5rem' }}>📝 Appeal Letter Template</h3>
            <p style={{ color: '#B99AEF', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
              WSIB/WSIAT appeal letter template. Personalizable for individual claim situations.
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.1rem', marginBottom: '0.5rem' }}>🗣️ Media Contact Template</h3>
            <p style={{ color: '#B99AEF', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
              Press release and media outreach template for sharing your story.
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.1rem', marginBottom: '0.5rem' }}>📢 Social Media Template</h3>
            <p style={{ color: '#B99AEF', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
              Advocacy post templates for every user base. Pair with your memes from the Memes page.
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px',
            padding: '1.5rem'
          }}>
            <h3 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.1rem', marginBottom: '0.5rem' }}>✊ Solidarity Letter</h3>
            <p style={{ color: '#B99AEF', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
              Coalition-building template to connect with other injured workers, disability advocates, and supporters.
            </p>
          </div>
        </div>

        <h2 style={{ color: '#B99AEF', marginTop: '2rem', fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          🗺️ Community Support — Resource Locations
        </h2>
        <p style={{ color: '#B99AEF', lineHeight: 1.7, marginBottom: '1.5rem', textAlign: 'left' }}>
          Merged from the Map page — locations across Ontario and Canada: WSIB offices, ODSP offices, senior centres, disability rights organizations, and creative activism spaces.
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>🩹 Injured Workers</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              WSIB offices, WSIAT hearing locations, injured worker support groups, and legal clinics across Ontario.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>♿ Disability Advocates</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              ODSP offices, disability rights organizations, independent living centres, and accessibility resource hubs.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>👵 Seniors</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Senior centres, elder care advocacy, pension offices, and aging-with-disability support networks across Canada.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            borderRadius: '12px'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#B99AEF', fontSize: '1.1rem' }}>🎨 Creative Resistance</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Art collectives, meme-making workshops, storytelling events, and creative activism spaces.
            </p>
          </div>
        </div>
      </div>
  );
}
