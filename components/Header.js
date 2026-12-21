import Link from 'next/link';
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

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 9999,
      background: '#050505',
      borderBottom: '2px solid #56328A',
      padding: '0.85rem 2rem',
      backdropFilter: 'blur(12px)',
      boxShadow: '0 4px 20px rgba(66, 200, 193, 0.15)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          <Link href="/" style={{
            color: '#42C8C1',
            textDecoration: 'none',
            fontWeight: '900',
            fontSize: '1.25rem',
            marginRight: '1rem',
            letterSpacing: '-0.5px',
            textShadow: '0 0 10px rgba(66, 200, 193, 0.5)',
          }}>
            LOOMYRAH
          </Link>
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <Link key={item.href} href={item.href} style={{
                padding: '0.55rem 0.95rem',
                background: isActive ? 'rgba(57, 255, 20, 0.15)' : 'transparent',
                border: isActive ? '1px solid #42C8C1' : '1px solid rgba(66, 200, 193, 0.3)',
                borderRadius: '6px',
                color: isActive ? '#ffffff' : '#B99AEF',
                textDecoration: 'none',
                fontSize: '0.88rem',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
                textShadow: isActive ? '0 0 10px rgba(66, 200, 193, 0.6)' : 'none',
              }}>
                {item.icon} {item.label}
              </Link>
            );
          })}
          <a href="https://3mpwrapp.ca" style={{
            marginLeft: 'auto',
            padding: '0.55rem 1rem',
            background: 'linear-gradient(135deg, #56328A 0%, #42C8C1 100%)',
            border: '2px solid #56328A',
            borderRadius: '6px',
            color: '#000000',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '0.88rem',
            transition: 'all 0.2s',
            whiteSpace: 'nowrap',
            boxShadow: '0 0 15px rgba(86, 50, 138, 0.4)',
          }}>
            🔗 3mpwrapp — Sister Project
          </a>

          <div style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'center',
            borderLeft: '1px solid rgba(66, 200, 193, 0.15)',
            paddingLeft: '1rem',
            marginLeft: '1rem',
          }}>
            <ThemeToggle />
            <a href="mailto:Injuredworker34@gmail.com" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(66, 200, 193, 0.3)',
              borderRadius: '6px',
              color: '#42C8C1',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>✉️</a>
            <a href="https://mastodon.social/@PhoenixRizin09" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(66, 200, 193, 0.3)',
              borderRadius: '6px',
              color: '#56328A',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>🐘</a>
            <a href="https://bsky.app/profile/phoenixrizin09.bsky.social" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(66, 200, 193, 0.3)',
              borderRadius: '6px',
              color: '#56328A',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>🦋</a>
            <a href="https://x.com/PhoenixRizin09" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(66, 200, 193, 0.3)',
              borderRadius: '6px',
              color: '#42C8C1',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>𝕏</a>
            <a href="https://www.facebook.com/share/1DghfUA3Mp/" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(66, 200, 193, 0.3)',
              borderRadius: '6px',
              color: '#56328A',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>📘</a>
            <a href="https://www.instagram.com/phoenixrizin09?knvt=MWVldG5obW05eWtlcQ==" target="_blank" rel="noopener noreferrer" style={{
              padding: '0.55rem 0.95rem',
              background: 'transparent',
              border: '1px solid rgba(66, 200, 193, 0.3)',
              borderRadius: '6px',
              color: '#42C8C1',
              textDecoration: 'none',
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>📷</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
