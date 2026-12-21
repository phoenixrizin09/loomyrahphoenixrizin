import Link from 'next/link';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Header({ active }) {
  const navItems = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/creative-resistance', label: 'Creative Resistance', icon: '🎨' },
    { href: '/the-dispatches', label: 'Articles & Investigations', icon: '📰' },
    { href: '/the-change-lab', label: 'The Change Lab', icon: '🧪' },
    { href: '/uncomfortable-truths', label: 'Uncomfortable Truths', icon: '⚠️' },
    { href: '/the-observatory', label: 'The Observatory', icon: '🔭' },
    { href: '/voices-perspectives', label: 'Voices & Perspectives', icon: '🗣️' },
    { href: '/memes', label: 'Memes (Original Gallery)', icon: '🖼️' },
    { href: '/community', label: 'Community', icon: '🤝' },
    { href: '/contact', label: 'Contact', icon: '📧' },
    { href: '/about', label: 'About', icon: 'ℹ️' },
  ];

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Skip to main content link */}
      <a
        href="#main-content"
        className="skip-link"
        style={{
          position: 'absolute',
          left: '0.5rem',
          top: '0.5rem',
          background: '#42C8C1',
          color: '#050505',
          padding: '0.75rem 1rem',
          borderRadius: '4px',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '1rem',
          zIndex: 99999,
          transform: 'translateY(-100%)',
          transition: 'transform 0.2s',
        }}
      >
        Skip to main content
      </a>

      <nav style={{
        position: 'sticky',
        top: 0,
        zIndex: 9999,
        background: '#050505',
        borderBottom: '2px solid #56328A',
        padding: '0.75rem 1rem',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 4px 20px rgba(66, 200, 193, 0.15)',
        width: '100%',
        boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0', width: '100%' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link href="/" style={{
                color: '#42C8C1',
                textDecoration: 'none',
                fontWeight: '900',
                fontSize: '1.25rem',
                letterSpacing: '-0.5px',
                textShadow: '0 0 10px rgba(66, 200, 193, 0.5)',
                minWidth: '44px',
                display: 'flex',
                alignItems: 'center',
              }}>
                LOOMYRAH
              </Link>
            </div>

            {/* Desktop nav links — hidden on mobile */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              flexWrap: 'wrap',
              '@media (max-width: 767px)': {
                display: 'none',
              },
            }}>
              {navItems.map((item) => {
                const isActive = active === item.href;
                return (
                  <Link key={item.href} href={item.href} style={{
                    padding: '0.65rem 1rem',
                    background: isActive ? 'rgba(66, 200, 193, 0.15)' : 'transparent',
                    border: isActive ? '1px solid #42C8C1' : '1px solid rgba(66, 200, 193, 0.3)',
                    borderRadius: '6px',
                    color: isActive ? '#ffffff' : '#B99AEF',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                    minWidth: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    transition: 'all 0.2s',
                  }}>
                    {item.icon} {item.label}
                  </Link>
                );
              })}
              <a href="https://3mpwrapp.ca" style={{
                marginLeft: '0.5rem',
                padding: '0.65rem 1rem',
                background: 'linear-gradient(135deg, #56328A 0%, #42C8C1 100%)',
                border: '2px solid #56328A',
                borderRadius: '6px',
                color: '#000000',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '0.88rem',
                minWidth: '44px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all 0.2s',
              }}>
                🔗 3mpwrapp
              </a>
            </div>

            {/* Desktop social links — hidden on mobile */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              '@media (max-width: 767px)': {
                display: 'none',
              },
            }}>
              <ThemeToggle />
              <a href="mailto:Injuredworker34@gmail.com" style={{
                padding: '0.65rem 1rem',
                background: 'transparent',
                border: '1px solid rgba(66, 200, 193, 0.3)',
                borderRadius: '6px',
                color: '#42C8C1',
                textDecoration: 'none',
                fontSize: '1rem',
                minWidth: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
              }}>✉️</a>
              <a href="https://mastodon.social/@PhoenixRizin09" target="_blank" rel="noopener noreferrer" style={{
                padding: '0.65rem 1rem',
                background: 'transparent',
                border: '1px solid rgba(66, 200, 193, 0.3)',
                borderRadius: '6px',
                color: '#56328A',
                textDecoration: 'none',
                fontSize: '1rem',
                minWidth: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
              }}>🐘</a>
              <a href="https://bsky.app/profile/phoenixrizin09.bsky.social" target="_blank" rel="noopener noreferrer" style={{
                padding: '0.65rem 1rem',
                background: 'transparent',
                border: '1px solid rgba(66, 200, 193, 0.3)',
                borderRadius: '6px',
                color: '#56328A',
                textDecoration: 'none',
                fontSize: '1rem',
                minWidth: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
              }}>🦋</a>
              <a href="https://x.com/PhoenixRizin09" target="_blank" rel="noopener noreferrer" style={{
                padding: '0.65rem 1rem',
                background: 'transparent',
                border: '1px solid rgba(66, 200, 193, 0.3)',
                borderRadius: '6px',
                color: '#42C8C1',
                textDecoration: 'none',
                fontSize: '1rem',
                minWidth: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
              }}>𝕏</a>
              <a href="https://www.facebook.com/share/1DghfUA3Mp/" target="_blank" rel="noopener noreferrer" style={{
                padding: '0.65rem 1rem',
                background: 'transparent',
                border: '1px solid rgba(66, 200, 193, 0.3)',
                borderRadius: '6px',
                color: '#56328A',
                textDecoration: 'none',
                fontSize: '1rem',
                minWidth: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
              }}>📘</a>
              <a href="https://www.instagram.com/phoenixrizin09?knvt=MWVldG5obW05eWtlcQ==" target="_blank" rel="noopener noreferrer" style={{
                padding: '0.65rem 1rem',
                background: 'transparent',
                border: '1px solid rgba(66, 200, 193, 0.3)',
                borderRadius: '6px',
                color: '#42C8C1',
                textDecoration: 'none',
                fontSize: '1rem',
                minWidth: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
              }}>📷</a>
            </div>

            {/* Mobile hamburger toggle — visible on mobile only */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '0.6rem',
                minWidth: '44px',
                minHeight: '44px',
              }}
            >
              {[1, 2, 3].map((i) => (
                <div key={i} style={{
                  width: '24px',
                  height: '3px',
                  background: '#B99AEF',
                  borderRadius: '2px',
                  transition: 'all 0.3s',
                }} />
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="menu"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: '#050505',
            zIndex: 10000,
            padding: '4rem 1rem 2rem',
            overflowY: 'auto',
          }}
        >
          <button
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'transparent',
              border: 'none',
              color: '#B99AEF',
              fontSize: '1.5rem',
              cursor: 'pointer',
              minWidth: '44px',
              minHeight: '44px',
              lineHeight: '1',
            }}
          >✕</button>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '2rem' }}>
            {navItems.map((item) => {
              const isActive = active === item.href;
              return (
                <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} style={{
                  padding: '0.9rem 1rem',
                  background: isActive ? 'rgba(66, 200, 193, 0.15)' : 'transparent',
                  border: isActive ? '1px solid #42C8C1' : '1px solid rgba(66, 200, 193, 0.3)',
                  borderRadius: '6px',
                  color: isActive ? '#ffffff' : '#B99AEF',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  minWidth: '44px',
                }}>
                  {item.icon} {item.label}
                </Link>
              );
            })}
            <a href="https://3mpwrapp.ca" onClick={() => setMenuOpen(false)} style={{
              display: 'block',
              margin: '1rem 0 0',
              padding: '0.9rem 1rem',
              background: 'linear-gradient(135deg, #56328A 0%, #42C8C1 100%)',
              border: '2px solid #56328A',
              borderRadius: '6px',
              color: '#000000',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '0.95rem',
              textAlign: 'center',
              minWidth: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.6rem',
            }}>
              🔗 3mpwrapp — Sister Project
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
