import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Work from './components/Work';
import Contact from './components/Contact';
import EditControl from './components/EditControl';
import { defaultSalonConfig } from './data/salonConfig';
import { Scissors, Heart } from 'lucide-react';

const Instagram = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Facebook = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function App() {
  const [salonData, setSalonData] = useState(() => {
    const saved = localStorage.getItem('saffron_shine_config');
    if (saved) {
      try {
        let parsed = JSON.parse(saved);
        // Replace old categories with new ones
        parsed.services = parsed.services.map(cat => {
          if (cat.category === "Grooming & Extras") {
            const beautyCat = defaultSalonConfig.services.find(c => c.category === "Beauty & Skin");
            return beautyCat || cat;
          }
          if (cat.category === "Treatments & Spa") {
            const makeupCat = defaultSalonConfig.services.find(c => c.category === "Makeup");
            return makeupCat || cat;
          }
          return cat;
        });

        // Merge missing default categories (like Nails Women)
        const savedCategories = parsed.services.map(c => c.category);
        defaultSalonConfig.services.forEach(defaultCat => {
          if (!savedCategories.includes(defaultCat.category)) {
            parsed.services.push(defaultCat);
          }
        });
        // Overwrite the gallery work items with new defaults from public folder
        parsed.work = defaultSalonConfig.work;
        return parsed;
      } catch (e) {
        console.error("Error parsing saved config, using default", e);
      }
    }
    return defaultSalonConfig;
  });

  const [editMode, setEditMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('saffron_admin_logged') === 'true';
    }
    return false;
  });

  // Panel starts invisible to regular users, but remains visible if admin is logged in
  const [panelVisible, setPanelVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('saffron_admin_logged') === 'true';
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem('saffron_shine_config', JSON.stringify(salonData));
  }, [salonData]);

  // Keyboard shortcut listener: Ctrl + Alt + A toggles the floating login panel
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'a') {
        setPanelVisible((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Reset to default configuration
  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all modifications back to default Saffron Shine details?")) {
      setSalonData(defaultSalonConfig);
      localStorage.removeItem('saffron_shine_config');
      alert("Configuration reset successfully!");
    }
  };

  // Export current config as a JSON file
  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(salonData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "salonConfig.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleAdminStatusChange = (status) => {
    setIsAdmin(status);
    if (status) {
      sessionStorage.setItem('saffron_admin_logged', 'true');
      setPanelVisible(true);
    } else {
      sessionStorage.removeItem('saffron_admin_logged');
      setEditMode(false);
      setPanelVisible(false); // Hide panel on logout
    }
  };

  const activeEditState = editMode && isAdmin;

  return (
    <div style={{ backgroundColor: '#0a0a0a', minHeight: '100vh', position: 'relative' }}>
      {/* Navigation */}
      <Navbar salonInfo={salonData.salonInfo} />

      {/* Main Sections */}
      <Hero 
        data={salonData} 
        editMode={activeEditState} 
        onUpdate={setSalonData} 
      />
      
      <About 
        data={salonData} 
        editMode={activeEditState} 
        onUpdate={setSalonData} 
      />
      
      <Services 
        data={salonData} 
        editMode={activeEditState} 
        onUpdate={setSalonData} 
      />
      
      <Work 
        data={salonData} 
        editMode={activeEditState} 
        onUpdate={setSalonData} 
      />
      
      <Contact 
        data={salonData} 
        editMode={activeEditState} 
        onUpdate={setSalonData} 
      />

      {/* Floating Edit Control Panel - Hidden by default */}
      {panelVisible && (
        <EditControl 
          editMode={editMode} 
          setEditMode={setEditMode} 
          isAdmin={isAdmin}
          setIsAdmin={handleAdminStatusChange}
          onReset={handleReset} 
          onExport={handleExport} 
        />
      )}

      {/* Luxury Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContainer}>
          <div style={styles.footerRow}>
            {/* Column 1: Brand info */}
            <div style={styles.footerCol}>
              {/* Double Click on Footer Logo activates the Admin Panel */}
              <div 
                style={styles.footerLogo} 
                onDoubleClick={() => setPanelVisible((prev) => !prev)}
                title="Double click to reveal Admin Login"
              >
                <Scissors size={20} color="#d4af37" style={{ transform: 'rotate(-45deg)' }} />
                <span style={styles.logoText}>
                  SAFFRON <span style={styles.logoHighlight}>SHINE</span>
                </span>
              </div>
              <p style={styles.footerDesc}>
                Premium Unisex Salon crafting luxury hair and beauty designs to elevate your personal style.
              </p>
              <div style={styles.socials}>
                <a href={salonData.salonInfo.instagram} target="_blank" rel="noreferrer" style={styles.socialIcon} title="Instagram">
                  <Instagram size={18} />
                </a>
                <a href={salonData.salonInfo.facebook} target="_blank" rel="noreferrer" style={styles.socialIcon} title="Facebook">
                  <Facebook size={18} />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div style={styles.footerCol}>
              <h4 style={styles.footerTitle}>Quick Links</h4>
              <ul style={styles.footerLinks}>
                <li><a href="#home" style={styles.footerLink}>Home</a></li>
                <li><a href="#about" style={styles.footerLink}>About Us</a></li>
                <li><a href="#services" style={styles.footerLink}>Services Menu</a></li>
                <li><a href="#work" style={styles.footerLink}>Portfolio Gallery</a></li>
                <li><a href="#contact" style={styles.footerLink}>Contact & Booking</a></li>
              </ul>
            </div>

            {/* Column 3: Contacts */}
            <div style={styles.footerCol}>
              <h4 style={styles.footerTitle}>Contact Us</h4>
              <p style={styles.footerContactText}>📞 Phone: {salonData.salonInfo.phone}</p>
              <p style={styles.footerContactText}>✉️ Email: {salonData.salonInfo.email}</p>
              <p style={styles.footerContactText}>📍 {salonData.salonInfo.address}</p>
            </div>
          </div>

          {/* Divider */}
          <div style={styles.footerDivider}></div>

          {/* Bottom Row */}
          <div style={styles.footerBottom}>
            <p style={styles.copyright}>
              © {new Date().getFullYear()} Saffron Shine Unisex Salon. All rights reserved.
            </p>
            <p style={styles.madeWith}>
              Designed with <Heart size={12} color="#ff4d4d" style={{ display: 'inline', fill: '#ff4d4d' }} /> for luxury grooming.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  footer: {
    backgroundColor: '#070707',
    borderTop: '1px solid rgba(212, 175, 55, 0.1)',
    padding: '80px 0 40px 0',
    color: '#a0a0a5',
    fontSize: '0.9rem',
    fontFamily: "'Outfit', sans-serif",
  },
  footerContainer: {
    width: '90%',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  footerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '40px',
    flexWrap: 'wrap',
  },
  footerCol: {
    flex: '1',
    minWidth: '250px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  footerLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    userSelect: 'none',
  },
  logoText: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.25rem',
    fontWeight: '700',
    letterSpacing: '1.5px',
    color: '#f5f5f7',
  },
  logoHighlight: {
    color: '#d4af37',
  },
  footerDesc: {
    fontSize: '0.85rem',
    lineHeight: '1.6',
    color: '#8a8a8e',
    margin: 0,
  },
  socials: {
    display: 'flex',
    gap: '12px',
  },
  socialIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#1a1a1a',
    color: '#a0a0a5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    border: '1px solid rgba(255,255,255,0.05)',
  },
  footerTitle: {
    color: '#f5f5f7',
    fontSize: '1rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontWeight: '600',
    marginBottom: '4px',
  },
  footerLinks: {
    listStyleType: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  footerLink: {
    color: '#8a8a8e',
    fontSize: '0.85rem',
    transition: 'color 0.2s ease',
  },
  footerContactText: {
    fontSize: '0.85rem',
    margin: 0,
    lineHeight: '1.6',
    color: '#8a8a8e',
  },
  footerDivider: {
    height: '1px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    margin: '40px 0 30px 0',
  },
  footerBottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
  },
  copyright: {
    fontSize: '0.8rem',
    color: '#6e6e73',
    margin: 0,
  },
  madeWith: {
    fontSize: '0.8rem',
    color: '#6e6e73',
    margin: 0,
  }
};

if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    footer a:hover {
      color: #d4af37 !important;
    }
    .social-icon:hover {
      background-color: rgba(212, 175, 55, 0.15) !important;
      color: #d4af37 !important;
      border-color: #d4af37 !important;
    }
  `;
  document.head.appendChild(style);
}
