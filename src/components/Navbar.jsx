import React, { useState, useEffect } from 'react';
import { Scissors, Menu, X, Phone } from 'lucide-react';

export default function Navbar({ salonInfo }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Our Work', href: '#work' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav style={{
      ...styles.navbar,
      ...(isScrolled ? styles.navbarScrolled : {})
    }}>
      <div style={styles.navContainer}>
        {/* Logo */}
        <a href="#home" style={styles.logo}>
          <Scissors size={24} color="#d4af37" style={{ transform: 'rotate(-45deg)' }} />
          <span style={styles.logoText}>
            SAFFRON <span style={styles.logoHighlight}>SHINE</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div style={styles.links} className="nav-links-desktop">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              style={styles.navLink}
              onMouseEnter={(e) => e.target.style.color = '#d4af37'}
              onMouseLeave={(e) => e.target.style.color = '#f5f5f7'}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Phone Button */}
        <div style={styles.ctaContainer}>
          <a href={`tel:${salonInfo.phone}`} style={styles.ctaBtn} className="nav-cta-btn">
            <Phone size={16} />
            <span>Call {salonInfo.phone}</span>
          </a>
          <button 
            style={styles.menuToggle} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="nav-toggle-btn"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={styles.mobileDrawer}>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              style={styles.mobileLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={`tel:${salonInfo.phone}`} 
            style={{ ...styles.ctaBtn, width: '100%', marginTop: '20px' }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <Phone size={16} />
            <span>Call {salonInfo.phone}</span>
          </a>
        </div>
      )}
    </nav>
  );
}

const styles = {
  navbar: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    backgroundColor: 'transparent',
    borderBottom: '1px solid transparent',
  },
  navbarScrolled: {
    backgroundColor: 'rgba(10, 10, 10, 0.95)',
    height: '70px',
    borderBottom: '1px solid rgba(212, 175, 55, 0.15)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)',
  },
  navContainer: {
    width: '90%',
    maxWidth: '1200px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
  },
  logoText: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.4rem',
    fontWeight: '700',
    letterSpacing: '2px',
    color: '#f5f5f7',
  },
  logoHighlight: {
    color: '#d4af37',
  },
  links: {
    display: 'flex',
    gap: '30px',
    alignItems: 'center',
  },
  navLink: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '0.9rem',
    fontWeight: '500',
    color: '#f5f5f7',
    letterSpacing: '1px',
    textTransform: 'uppercase',
  },
  ctaContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  ctaBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '10px 20px',
    backgroundColor: '#d4af37',
    color: '#000',
    borderRadius: '4px',
    fontWeight: '600',
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    transition: 'all 0.3s ease',
  },
  menuToggle: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: '#f5f5f7',
    cursor: 'pointer',
  },
  mobileDrawer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    width: '100%',
    backgroundColor: 'rgba(10, 10, 10, 0.98)',
    borderBottom: '1px solid rgba(212, 175, 55, 0.15)',
    padding: '24px 5%',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
    zIndex: 999,
  },
  mobileLink: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '1rem',
    fontWeight: '500',
    color: '#f5f5f7',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '8px',
  }
};

// Add CSS media query rules via JS stylesheet injection for responsive navbar
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @media (max-width: 768px) {
      .nav-links-desktop {
        display: none !important;
      }
      .nav-cta-btn {
        display: none !important;
      }
      .nav-toggle-btn {
        display: block !important;
      }
    }
  `;
  document.head.appendChild(style);
}
