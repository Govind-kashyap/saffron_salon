import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, ExternalLink } from 'lucide-react';

export default function Contact({ data, editMode, onUpdate }) {
  const { salonInfo, hours } = data;
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Haircuts & Styling',
    message: ''
  });

  const handleInfoChange = (key, val) => {
    onUpdate({
      ...data,
      salonInfo: {
        ...data.salonInfo,
        [key]: val
      }
    });
  };

  const handleHourChange = (idx, field, val) => {
    const updatedHours = [...hours];
    updatedHours[idx] = {
      ...updatedHours[idx],
      [field]: val
    };
    onUpdate({
      ...data,
      hours: updatedHours
    });
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in your name and phone number!");
      return;
    }
    
    const subject = `Booking Request - Saffron Shine Unisex Salon`;
    const body = `Hello Saffron Shine Team,\n\nI would like to book a service appointment at your salon. Here are my details:\n\n` +
                 `- Client Name: ${formData.name}\n` +
                 `- Phone Number: ${formData.phone}\n` +
                 `- Email Address: ${formData.email || 'Not Provided'}\n` +
                 `- Service Requested: ${formData.service}\n` +
                 `- Special Notes: ${formData.message || 'None'}\n\n` +
                 `Please contact me to confirm the date and slot.\n\nThank you!`;
    
    // Redirect to mailto link
    window.location.href = `mailto:${salonInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: 'Haircuts & Styling', message: '' });
    }, 4000);
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in your name and phone number!");
      return;
    }

    const waMessage = `*New Booking Request - Saffron Shine Unisex Salon*\n\n` +
                      `• *Name:* ${formData.name}\n` +
                      `• *Phone:* ${formData.phone}\n` +
                      `• *Email:* ${formData.email || 'Not Provided'}\n` +
                      `• *Service:* ${formData.service}\n` +
                      `• *Notes:* ${formData.message || 'None'}\n\n` +
                      `Please check availability and confirm.`;

    const cleanPhone = salonInfo.phone.replace(/\D/g, ''); // strip non-digits
    // If number doesn't start with country code, prefix with 91 for India
    const targetPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    
    window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(waMessage)}`, '_blank');
    
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: 'Haircuts & Styling', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" style={styles.contactSection}>
      <div className="section-header">
        <span className="section-subtitle">Get In Touch</span>
        <h2 className="section-title">Visit Saffron Shine</h2>
      </div>

      <div className="grid-2" style={styles.contactGrid}>
        {/* Left Side: Info & Hours */}
        <div style={styles.infoCol}>
          <h3 style={styles.colTitle}>Salon Information</h3>

          <div style={styles.infoList}>
            {/* Phone */}
            <div style={styles.infoItem}>
              <div style={styles.iconCircle}><Phone size={18} color="#d4af37" /></div>
              <div style={styles.infoText}>
                <span style={styles.infoLabel}>Call Us</span>
                <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`}>
                  {editMode ? (
                    <input 
                      type="text" 
                      value={salonInfo.phone} 
                      onChange={(e) => handleInfoChange('phone', e.target.value)}
                      style={styles.editInput}
                    />
                  ) : (
                    <a href={`tel:${salonInfo.phone}`} style={styles.infoValue}>{salonInfo.phone}</a>
                  )}
                  <span className="edit-indicator">Edit Phone</span>
                </div>
              </div>
            </div>

            {/* Email */}
            <div style={styles.infoItem}>
              <div style={styles.iconCircle}><Mail size={18} color="#d4af37" /></div>
              <div style={styles.infoText}>
                <span style={styles.infoLabel}>Gmail</span>
                <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`}>
                  {editMode ? (
                    <input 
                      type="text" 
                      value={salonInfo.email} 
                      onChange={(e) => handleInfoChange('email', e.target.value)}
                      style={styles.editInput}
                    />
                  ) : (
                    <a href={`mailto:${salonInfo.email}`} style={styles.infoValue}>{salonInfo.email}</a>
                  )}
                  <span className="edit-indicator">Edit Email</span>
                </div>
              </div>
            </div>

            {/* Address */}
            <div style={styles.infoItem}>
              <div style={styles.iconCircle}><MapPin size={18} color="#d4af37" /></div>
              <div style={styles.infoText}>
                <span style={styles.infoLabel}>Our Location</span>
                <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`}>
                  {editMode ? (
                    <textarea 
                      value={salonInfo.address} 
                      onChange={(e) => handleInfoChange('address', e.target.value)}
                      style={styles.editTextarea}
                    />
                  ) : (
                    <p style={styles.infoValueText}>{salonInfo.address}</p>
                  )}
                  <span className="edit-indicator">Edit Address</span>
                </div>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <h3 style={{ ...styles.colTitle, marginTop: '40px' }}>Business Hours</h3>
          <div style={styles.hoursCard} className="glass-card">
            <div style={styles.hoursIcon}><Clock size={20} color="#d4af37" /></div>
            <div style={styles.hoursList}>
              {hours.map((h, idx) => (
                <div key={idx} style={styles.hourRow}>
                  <span style={styles.hourDay}>{h.day}</span>
                  <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`}>
                    {editMode ? (
                      <input 
                        type="text" 
                        value={h.time} 
                        onChange={(e) => handleHourChange(idx, 'time', e.target.value)}
                        style={styles.editHourInput}
                      />
                    ) : (
                      <span style={styles.hourTime}>{h.time}</span>
                    )}
                    <span className="edit-indicator">Edit</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Appointment / Contact Form */}
        <div style={styles.formCol} className="glass-card">
          <h3 style={styles.colTitle}>Book An Appointment</h3>
          <p style={styles.formSubtitle}>Submit a booking request. You can send it directly to the owner via Email or WhatsApp.</p>

          {formSubmitted ? (
            <div style={styles.successMessage}>
              <CheckCircle size={48} color="#d4af37" />
              <h4 style={styles.successTitle}>Booking Request Processed!</h4>
              <p style={styles.successDesc}>Thank you for choosing Saffron Shine. Your composer/chat is opening. Our styling coordinator will also reach back to you at <strong>{formData.phone}</strong>.</p>
            </div>
          ) : (
            <form onSubmit={handleEmailSubmit} style={styles.form}>
              <div className="form-group">
                <label>Your Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Govind Kumar"
                />
              </div>

              <div style={styles.formRow} className="form-row-mobile">
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Phone Number</label>
                  <input 
                    type="tel" 
                    className="form-control" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                  />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Preferred Service</label>
                  <select 
                    className="form-control"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option>Haircuts & Styling</option>
                    <option>Hair Coloring</option>
                    <option>Treatments & Spa</option>
                    <option>Grooming & Extras</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Message / Special Requests</label>
                <textarea 
                  className="form-control" 
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your styling preferences or preferred time slot..."
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={16} />
                  <span>Send Request via Email</span>
                </button>
                <button type="button" onClick={handleWhatsAppSubmit} className="btn btn-outline" style={styles.waBtn}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                  <span>Book via WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Styled Map Placeholder */}
      <div style={styles.mapContainer}>
        <div style={styles.mapOverlay}>
          <MapPin size={32} color="#d4af37" />
          <h4 style={styles.mapTitle}>Saffron Shine Unisex Salon</h4>
          <p style={styles.mapDesc}>{salonInfo.address}</p>
          <a 
            href={`https://maps.google.com/?q=${encodeURIComponent(salonInfo.address)}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={styles.mapLink}
          >
            <span>View on Google Maps</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

const styles = {
  contactSection: {
    backgroundColor: '#0a0a0a',
    borderBottom: '1px solid rgba(212, 175, 55, 0.1)',
  },
  contactGrid: {
    gap: '50px',
    alignItems: 'start',
  },
  infoCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  colTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '2rem',
    color: '#f5f5f7',
    marginBottom: '20px',
  },
  infoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  iconCircle: {
    width: '46px',
    height: '46px',
    borderRadius: '50%',
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  infoLabel: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    color: '#6e6e73',
    letterSpacing: '1px',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#f5f5f7',
    transition: 'color 0.2s ease',
  },
  infoValueText: {
    fontSize: '0.95rem',
    color: '#a0a0a5',
    margin: 0,
  },
  editInput: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#f5f5f7',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '4px 8px',
    width: '100%',
  },
  editTextarea: {
    fontSize: '0.85rem',
    color: '#a0a0a5',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '8px',
    width: '100%',
    minHeight: '60px',
  },
  hoursCard: {
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(18, 18, 18, 0.6)',
    border: '1px solid rgba(212, 175, 55, 0.12)',
    padding: '24px',
    marginTop: '10px',
  },
  hoursIcon: {
    marginTop: '2px',
  },
  hoursList: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  hourRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    borderBottom: '1px dashed rgba(255, 255, 255, 0.05)',
    paddingBottom: '8px',
  },
  hourDay: {
    color: '#a0a0a5',
    fontWeight: '500',
  },
  hourTime: {
    color: '#f5f5f7',
    fontWeight: '600',
  },
  editHourInput: {
    fontSize: '0.85rem',
    color: '#f5f5f7',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '2px 6px',
    textAlign: 'right',
    width: '140px',
  },
  formCol: {
    backgroundColor: 'rgba(18, 18, 18, 0.4)',
    border: '1px solid rgba(212, 175, 55, 0.15)',
    padding: '40px',
  },
  formSubtitle: {
    fontSize: '0.9rem',
    color: '#a0a0a5',
    marginBottom: '24px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  formRow: {
    display: 'flex',
    gap: '16px',
  },
  waBtn: {
    width: '100%', 
    borderColor: '#25D366', 
    color: '#25D366',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  successMessage: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '40px 20px',
  },
  successTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.8rem',
    color: '#d4af37',
    margin: '16px 0 8px 0',
  },
  successDesc: {
    fontSize: '0.9rem',
    color: '#a0a0a5',
    lineHeight: '1.6',
  },
  mapContainer: {
    marginTop: '60px',
    height: '350px',
    borderRadius: '8px',
    backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    overflow: 'hidden',
    border: '1px solid rgba(212, 175, 55, 0.15)',
  },
  mapOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(10, 10, 10, 0.85)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    textAlign: 'center',
    zIndex: 2,
  },
  mapTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.8rem',
    color: '#f5f5f7',
    margin: '12px 0 6px 0',
  },
  mapDesc: {
    fontSize: '0.9rem',
    color: '#a0a0a5',
    maxWidth: '500px',
    marginBottom: '16px',
  },
  mapLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: '#d4af37',
    fontSize: '0.85rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    borderBottom: '1px solid #d4af37',
    paddingBottom: '2px',
  }
};

if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @media (max-width: 768px) {
      #contact .grid-2 {
        grid-template-columns: 1fr !important;
      }
      .form-row-mobile {
        flex-direction: column !important;
      }
    }
  `;
  document.head.appendChild(style);
}
