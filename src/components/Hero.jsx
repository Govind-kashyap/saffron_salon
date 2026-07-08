import React from 'react';
import { Calendar, Compass } from 'lucide-react';

export default function Hero({ data, editMode, onUpdate }) {
  const { name, tagline, phone } = data.salonInfo;

  const handleTextChange = (key, val) => {
    onUpdate({
      ...data,
      salonInfo: {
        ...data.salonInfo,
        [key]: val
      }
    });
  };

  return (
    <section id="home" style={styles.heroSection}>
      {/* Background Overlay */}
      <div style={styles.heroOverlay}></div>
      <div style={styles.heroBgPattern}></div>

      <div style={styles.heroContent}>
        {/* Status Badge */}
        <div style={styles.badge} className="fade-in">
          <span style={styles.pulseDot}></span>
          <span style={styles.badgeText}>Open Daily • 8:00 AM - 8:00 PM</span>
        </div>

        {/* Salon Name (Editable) */}
        <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`} style={styles.titleWrapper}>
          {editMode ? (
            <input
              type="text"
              value={name}
              onChange={(e) => handleTextChange('name', e.target.value)}
              style={{ ...styles.heroTitle, ...styles.inputField }}
            />
          ) : (
            <h1 style={styles.heroTitle}>
              {name.split(' ').map((word, i) => (
                <span key={i} style={i === 2 ? { color: '#d4af37' } : {}}>
                  {word}{' '}
                </span>
              ))}
            </h1>
          )}
          <span className="edit-indicator">Edit Title</span>
        </div>

        {/* Tagline (Editable) */}
        <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`} style={styles.taglineWrapper}>
          {editMode ? (
            <input
              type="text"
              value={tagline}
              onChange={(e) => handleTextChange('tagline', e.target.value)}
              style={{ ...styles.heroTagline, ...styles.inputField }}
            />
          ) : (
            <p style={styles.heroTagline}>{tagline}</p>
          )}
          <span className="edit-indicator">Edit Tagline</span>
        </div>

        {/* CTAs */}
        <div style={styles.ctaGroup}>
          <a href="#contact" className="btn btn-primary">
            <Calendar size={18} />
            <span>Book Appointment</span>
          </a>
          <a href="#services" className="btn btn-outline">
            <Compass size={18} />
            <span>Explore Services</span>
          </a>
        </div>
      </div>

      {/* Floating scroll indicator */}
      <div style={styles.scrollIndicator}>
        <div style={styles.scrollDot}></div>
      </div>
    </section>
  );
}

const styles = {
  heroSection: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600&auto=format&fit=crop')",
    backgroundSize: 'cover',
    backgroundPosition: 'center 30%',
    padding: '0 5%',
    textAlign: 'center',
    position: 'relative',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(5, 5, 5, 0.85)',
    zIndex: 1,
  },
  heroBgPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'radial-gradient(circle, rgba(212, 175, 55, 0.04) 0%, transparent 80%)',
    zIndex: 2,
  },
  heroContent: {
    position: 'relative',
    zIndex: 10,
    maxWidth: '850px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '24px',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    borderRadius: '30px',
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    marginBottom: '10px',
  },
  pulseDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#4ade80',
    boxShadow: '0 0 10px #4ade80',
    animation: 'pulse 2s infinite',
  },
  badgeText: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: '#d4af37',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
  },
  titleWrapper: {
    width: '100%',
  },
  heroTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '4.5rem',
    lineHeight: '1.1',
    fontWeight: '600',
    color: '#f5f5f7',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    margin: 0,
    '@media (max-width: 768px)': {
      fontSize: '2.8rem',
    }
  },
  taglineWrapper: {
    width: '100%',
    maxWidth: '650px',
  },
  heroTagline: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '1.25rem',
    color: '#a0a0a5',
    fontWeight: '300',
    letterSpacing: '1px',
    margin: 0,
  },
  inputField: {
    backgroundColor: 'rgba(26, 26, 26, 0.85)',
    border: '1px solid #d4af37',
    borderRadius: '8px',
    padding: '12px',
    textAlign: 'center',
    color: '#f5f5f7',
    width: '100%',
  },
  ctaGroup: {
    display: 'flex',
    gap: '16px',
    marginTop: '16px',
    '@media (max-width: 480px)': {
      flexDirection: 'column',
      width: '100%',
    }
  },
  scrollIndicator: {
    position: 'absolute',
    bottom: '40px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '26px',
    height: '42px',
    borderRadius: '15px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '6px',
    zIndex: 10,
  },
  scrollDot: {
    width: '4px',
    height: '8px',
    backgroundColor: '#d4af37',
    borderRadius: '2px',
    animation: 'bounce 1.5s infinite',
  }
};

if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes pulse {
      0% { transform: scale(0.95); opacity: 0.8; }
      50% { transform: scale(1.05); opacity: 1; }
      100% { transform: scale(0.95); opacity: 0.8; }
    }
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(6px); }
    }
    @media (max-width: 768px) {
      #home h1 {
        font-size: 2.8rem !important;
      }
      #home p {
        font-size: 1.05rem !important;
      }
      #home {
        background-position: center 20% !important;
      }
    }
  `;
  document.head.appendChild(style);
}
