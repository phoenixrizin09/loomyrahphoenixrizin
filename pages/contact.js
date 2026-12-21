import Link from 'next/link';
import Header from '../components/Header';
import SEO from '../components/SEO';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [showEmail, setShowEmail] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #050505 0%, #001a1a 50%, #050505 100%)',
      color: '#F3F0F8',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 'clamp(1rem, 4vw, 2rem)'
    }} id="main-content">
      <Header active="/contact" />
      <SEO
        title="Contact"
        description="Contact LOOMYRAH — connect and contribute. Have something to say? A story to share? Reach out."
        image="/images/og-contact.png"
        url="/contact"
      />

        <Link href="/" style={{ color: '#B99AEF', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block' }}>
          ← Back to Home
        </Link>

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>📧</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            color: '#B99AEF'
          }}>
            Connect with LOOMYRAH
          </h1>
          <p style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)', marginBottom: '1rem', color: '#B99AEF', fontWeight: '700' }}>
            Connect & Contribute
          </p>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto 2rem',
          lineHeight: 1.9,
          color: '#B99AEF',
          textAlign: 'left'
        }}>
          <p>LOOMYRAH is an evolving platform, and meaningful conversations grow when people participate.</p>
          <p>We welcome inquiries, topic suggestions, collaboration proposals, interview requests, personal stories, creative contributions and constructive feedback.</p>
          <p>Whether you have an experience to share, an issue worth exploring or an idea that could contribute to meaningful discussion, we'd love to hear from you.</p>
        </div>
        <div style={{
          background: 'rgba(86, 50, 138, 0.1)',
          border: '1px solid #56328A',
          borderRadius: '15px',
          padding: '1.5rem',
          marginBottom: '2rem'
        }}>
          <p style={{ margin: 0, color: '#B99AEF', fontWeight: 'bold', marginBottom: '0.5rem' }}>🔗 Sister Project: 3mpwrapp</p>
          <p style={{ margin: 0, color: '#ccc', fontSize: '0.95rem' }}>
            This site is a sister project of <strong>3mpwrapp</strong> — the justice workflow app
            for injured workers and persons with disabilities. Every page connects to all 3mpwrapp user bases:
            injured workers, disability advocates, seniors, and creative resistance.
          </p>
          <a href="https://3mpwrapp.ca" style={{
            display: 'inline-block',
            marginTop: '1rem',
            padding: '0.75rem 1.5rem',
            background: 'linear-gradient(135deg, #56328A 0%, #42C8C1 100%)',
            border: '2px solid #56328A',
            borderRadius: '50px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1rem'
          }}>
            Visit 3mpwrapp →
          </a>
        </div>

        <h2 style={{ color: '#B99AEF', marginTop: 0, fontSize: '1.75rem', marginBottom: '1.5rem' }}>
          Possible Submissions
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Personal stories and lived experiences.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Articles and opinion pieces.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Interview and guest suggestions.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Research and resource recommendations.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Creative work and awareness graphics.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Accessibility feedback.
            </p>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(66, 200, 193, 0.2)',
            borderRadius: '12px'
          }}>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6, margin: 0 }}>
              Collaboration proposals.
            </p>
          </div>
        </div>

        <div style={{
          maxWidth: '800px',
          margin: '0 auto 2rem',
          padding: '1.5rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(66, 200, 193, 0.2)',
          borderRadius: '12px',
          lineHeight: 1.7,
          color: '#B99AEF',
          fontSize: '0.9rem'
        }}>
          <p style={{ marginBottom: '0.5rem' }}>
            Please do not submit confidential personal information, medical records or identifying details
            about another person without appropriate permission.
          </p>
          <p style={{ marginBottom: '0', fontWeight: '600' }}>
            Your perspective matters. Let's make room for the conversations that matter.
          </p>
        </div>

        {/* Support LOOMYRAH — E-Transfer */}
        <div style={{
          maxWidth: '800px',
          margin: '0 auto 3rem',
          padding: '2rem',
          background: 'linear-gradient(135deg, rgba(86, 50, 138, 0.15) 0%, rgba(66, 200, 193, 0.1) 100%)',
          border: '2px solid #56328A',
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💝</div>
          <h2 style={{ color: '#B99AEF', marginTop: 0, marginBottom: '1rem', fontSize: '1.75rem' }}>Support LOOMYRAH</h2>
          <p style={{ marginBottom: '1rem', fontSize: '1rem', opacity: 0.9 }}>
            Tips and gifts support LOOMYRAH's activism, creative resistance, and research work — not 3mpwrapp.
          </p>

          <div style={{
            background: 'rgba(0,0,0,0.3)',
            border: '1px solid rgba(66, 200, 193, 0.3)',
            borderRadius: '8px',
            padding: '1.25rem',
            marginBottom: '1rem',
            display: 'inline-block',
            minWidth: '260px'
          }}>
            <p style={{ margin: 0, color: '#42C8C1', fontSize: '0.85rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
              E-Transfer email
            </p>
            <button onClick={() => setShowEmail(!showEmail)} style={{
              background: 'transparent',
              border: '1px solid #42C8C1',
              color: '#42C8C1',
              borderRadius: '6px',
              padding: '0.6rem 1rem',
              fontSize: '1rem',
              cursor: 'pointer',
              fontFamily: 'monospace',
              textDecoration: 'none'
            }}>
              {showEmail ? 'bookwormliss@hotmail.com' : 'Reveal email'}
            </button>
            {showEmail && (
              <p style={{ margin: '0.5rem 0 0', color: '#B99AEF', fontSize: '0.85rem', fontStyle: 'italic' }}>
                Use Interac e-Transfer. No security question needed — auto-deposit.
              </p>
            )}
          </div>

          <div style={{
            background: 'rgba(0,0,0,0.2)',
            borderRadius: '8px',
            padding: '1rem',
            marginTop: '1rem'
          }}>
            <p style={{ margin: 0, color: '#D9B66F', fontSize: '0.85rem', lineHeight: 1.5, fontWeight: '600' }}>
              ⚠️ Tips / gifts only — not a charitable donation. No tax receipt issued.
            </p>
            <p style={{ margin: '0.5rem 0 0', color: '#B99AEF', fontSize: '0.85rem', lineHeight: 1.5 }}>
              LOOMYRAH is not a registered charity or non-profit. Gifts are personal support for
              PhoenixRizin09's creative and advocacy work. They are not connected to 3mpwrapp,
              are not tax-deductible, and do not provide any goods or services in return.
            </p>
          </div>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} style={{ background: 'rgba(0,0,0,0.3)', padding: '2rem', borderRadius: '15px' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={inputStyle}
                required
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={inputStyle}
                required
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{ ...inputStyle, minHeight: '150px', resize: 'vertical' }}
                required
              />
            </div>

            <button type="submit" style={{
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, #56328A 0%, #42C8C1 100%)',
              border: 'none',
              borderRadius: '50px',
              color: 'white',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              width: '100%'
            }}>
              Send Message
            </button>
          </form>
        ) : (
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '3rem', borderRadius: '15px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#B99AEF' }}>Message Sent!</h2>
            <p>We'll get back to you soon. In solidarity.</p>
          </div>
        )}
      </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.8rem',
  background: '#2a1a40',
  border: '2px solid #56328A',
  borderRadius: '8px',
  color: 'white',
  fontSize: '1rem',
};
