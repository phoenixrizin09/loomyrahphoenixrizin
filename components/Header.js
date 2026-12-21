import Link from 'next/link';
import { useState, useEffect } from 'react';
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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 767);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <>
      <style jsx>{`
        .loomyrah-header {
          position: sticky;
          top: 0;
          z-index: 9999;
          background: #050505;
          border-bottom: 2px solid #56328A;
          padding: 0.75rem 1rem;
          backdrop-filter: blur(12px);
          box-shadow: 0 4px 20px rgba(66, 200, 193, 0.15);
          width: 100%;
          box-sizing: border-box;
        }
        .skip-link {
          position: absolute;
          left: 0.5rem;
          top: 0.5rem;
          background: #42C8C1;
          color: #050505;
          padding: 0.75rem 1rem;
          border-radius: 4px;
          text-decoration: none;
          font-weight: bold;
          font-size: 1rem;
          z-index: 99999;
          transform: translateY(-100%);
          transition: transform 0.2s;
        }
        .skip-link:focus {
          transform: translateY(0);
        }
        .header-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0;
          width: 100%;
          box-sizing: border-box;
        }
        .header-top {
          display: flex;
          alignItems: center;
          justifyContent: space-between;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .logo-link {
          color: #42C8C1;
          text-decoration: none;
          font-weight: 900;
          font-size: 1.25rem;
          letterSpacing: -0.5px;
          text-shadow: 0 0 10px rgba(66, 200, 193, 0.5);
          min-width: 44px;
          display: flex;
          align-items: center;
        }
        .desktop-nav {
          display: flex;
          alignItems: center;
          gap: 0.4rem;
          flexWrap: wrap;
        }
        .desktop-social {
          display: flex;
          alignItems: center;
          gap: 0.4rem;
        }
        .mobile-toggle {
          display: none;
          flexDirection: column;
          gap: 5px;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0.6rem;
          minWidth: 44px;
          minHeight: 44px;
        }
        .mobile-toggle div {
          width: 24px;
          height: 3px;
          background: #B99AEF;
          borderRadius: 2px;
          transition: all 0.3s;
        }
        .nav-link {
          padding: 0.65rem 1rem;
          background: transparent;
          border: 1px solid rgba(66, 200, 193, 0.3);
          borderRadius: 6px;
          color: #B99AEF;
          text-decoration: none;
          fontSize: 0.88rem;
          minWidth: 44px;
          display: flex;
          alignItems: center;
          gap: 0.4rem;
          transition: all 0.2s;
        }
        .nav-link.active {
          background: rgba(66, 200, 193, 0.15);
          border-color: #42C8C1;
          color: #ffffff;
        }
        .social-link {
          padding: 0.65rem 1rem;
          background: transparent;
          border: 1px solid rgba(66, 200, 193, 0.3);
          borderRadius: 6px;
          color: #56328A;
          textDecoration: none;
          fontSize: 1rem;
          minWidth: 44px;
          display: flex;
          alignItems: center;
          justifyContent: center;
          transition: all 0.2s;
        }
        .social-link.mail {
          color: #42C8C1;
        }
        .three-mpwrapp {
          marginLeft: 0.5rem;
          padding: 0.65rem 1rem;
          background: linear-gradient(135deg, #56328A 0%, #42C8C1 100%);
          border: 2px solid #56328A;
          borderRadius: 6px;
          color: #000000;
          textDecoration: none;
          fontWeight: bold;
          fontSize: 0.88rem;
          minWidth: 44px;
          display: flex;
          alignItems: center;
          gap: 0.4rem;
          transition: all 0.2s;
        }

        @media (max-width: 767px) {
          .desktop-nav {
            display: none !important;
          }
          .desktop-social {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }

        @media (min-width: 768px) {
          .mobile-toggle {
            display: none !important;
          }
        }

        #mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: #050505;
          z-index: 10000;
          padding: 4rem 1rem 2rem;
          overflowY: auto;
        }
        #mobile-menu .close-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: transparent;
          border: none;
          color: #B99AEF;
          fontSize: 1.5rem;
          cursor: pointer;
          minWidth: 44px;
          minHeight: 44px;
          lineHeight: 1;
        }
        #mobile-menu nav {
          display: flex;
          flexDirection: column;
          gap: 0.5rem;
          marginTop: 2rem;
        }
        #mobile-menu .mobile-nav-link {
          padding: 0.9rem 1rem;
          background: transparent;
          border: 1px solid rgba(66, 200, 193, 0.3);
          borderRadius: 6px;
          color: #B99AEF;
          textDecoration: none;
          fontSize: 1rem;
          transition: all 0.2s;
          display: flex;
          alignItems: center;
          gap: 0.6rem;
          minWidth: 44px;
        }
        #mobile-menu .mobile-nav-link.active {
          background: rgba(66, 200, 193, 0.15);
          borderColor: #42C8C1;
          color: #ffffff;
        }
        #mobile-menu .mobile-three-mpwrapp {
          display: block;
          margin: 1rem 0 0;
          padding: 0.9rem 1rem;
          background: linear-gradient(135deg, #56328A 0%, #42C8C1 100%);
          border: 2px solid #56328A;
          borderRadius: 6px;
          color: #000000;
          textDecoration: none;
          fontWeight: bold;
          fontSize: 0.95rem;
          textAlign: center;
          minWidth: 44px;
          display: flex;
          alignItems: center;
          justifyContent: center;
          gap: 0.6rem;
        }

        * {
          box-sizing: border-box;
        }
        html {
          overflow-x: hidden;
        }
        body {
          overflow-x: hidden;
          margin: 0;
        }
      `}</style>

      {/* Skip to main content link */}
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to main content
      </a>

      <nav className="loomyrah-header">
        <div className="header-container">
          <div className="header-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link href="/" className="logo-link">
                LOOMYRAH
              </Link>
            </div>

            {/* Desktop nav links — hidden on mobile via CSS */}
            <div className="desktop-nav">
              {navItems.map((item) => {
                const isActive = active === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-link${isActive ? ' active' : ''}`}
                  >
                    {item.icon} {item.label}
                  </Link>
                );
              })}
              <a
                href="https://3mpwrapp.ca"
                className="three-mpwrapp"
              >
                🔗 3mpwrapp
              </a>
            </div>

            {/* Desktop social links — hidden on mobile via CSS */}
            <div className="desktop-social">
              <ThemeToggle />
              <a href="mailto:Injuredworker34@gmail.com" className="social-link mail">
                ✉️
              </a>
              <a href="https://mastodon.social/@PhoenixRizin09" target="_blank" rel="noopener noreferrer" className="social-link">
                🐘
              </a>
              <a href="https://bsky.app/profile/phoenixrizin09.bsky.social" target="_blank" rel="noopener noreferrer" className="social-link">
                🦋
              </a>
              <a href="https://x.com/PhoenixRizin09" target="_blank" rel="noopener noreferrer" className="social-link">
                𝕏
              </a>
              <a href="https://www.facebook.com/share/1DghfUA3Mp/" target="_blank" rel="noopener noreferrer" className="social-link">
                📘
              </a>
              <a href="https://www.instagram.com/phoenixrizin09" target="_blank" rel="noopener noreferrer" className="social-link">
                📷
              </a>
            </div>

            {/* Mobile hamburger toggle — visible on mobile only */}
            <button
              className="mobile-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {[1, 2, 3].map((i) => (
                <div key={i} />
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div id="mobile-menu" role="menu">
          <button
            className="close-btn"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
          <nav>
            {navItems.map((item) => {
              const isActive = active === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`mobile-nav-link${isActive ? ' active' : ''}`}
                >
                  {item.icon} {item.label}
                </Link>
              );
            })}
            <a
              href="https://3mpwrapp.ca"
              onClick={() => setMenuOpen(false)}
              className="mobile-three-mpwrapp"
            >
              🔗 3mpwrapp — Sister Project
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
