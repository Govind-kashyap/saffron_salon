import React from 'react';
import { Award, Compass, Sparkles } from 'lucide-react';

export default function About({ data, editMode, onUpdate }) {
  const { title, subtitle, description, features, imageMain, imageSub } = data.about;

  const handleTextChange = (key, val) => {
    onUpdate({
      ...data,
      about: {
        ...data.about,
        [key]: val
      }
    });
  };

  const handleFeatureChange = (index, key, val) => {
    const updatedFeatures = [...features];
    updatedFeatures[index] = {
      ...updatedFeatures[index],
      [key]: val
    };
    onUpdate({
      ...data,
      about: {
        ...data.about,
        features: updatedFeatures
      }
    });
  };

  const handleImageUpload = (key, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        let width = img.width;
        let height = img.height;

        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
        handleTextChange(key, dataUrl);
      };
    };
  };

  // Map icon strings to Lucide components
  const getIcon = (index) => {
    switch (index) {
      case 0: return <Award size={24} color="#d4af37" />;
      case 1: return <Sparkles size={24} color="#d4af37" />;
      default: return <Compass size={24} color="#d4af37" />;
    }
  };

  return (
    <section id="about" style={styles.aboutSection}>
      <div className="section-header">
        <span className="section-subtitle">Discover Saffron Shine</span>
        <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`} style={{ display: 'inline-block' }}>
          {editMode ? (
            <input 
              type="text" 
              value={title} 
              onChange={(e) => handleTextChange('title', e.target.value)}
              style={styles.editTitleInput}
            />
          ) : (
            <h2 className="section-title">{title}</h2>
          )}
          <span className="edit-indicator">Edit Title</span>
        </div>
      </div>

      <div className="grid-2">
        {/* Left Side: Images & Visual Collage */}
        <div style={styles.imageCol}>
          <div style={styles.collageMain}>
            <img 
              src={imageMain || "/sallon/sallon_2.jpeg"} 
              alt="Salon Interior" 
              style={styles.mainImg}
            />
            {editMode && (
              <div style={styles.imgEditOverlay}>
                <input 
                  type="text" 
                  value={imageMain?.startsWith('data:') ? '[Local Uploaded Photo]' : (imageMain || '')} 
                  onChange={(e) => handleTextChange('imageMain', e.target.value)}
                  style={styles.imgLinkInput}
                  placeholder="Paste Image URL"
                />
                <label style={styles.uploadBtn}>
                  Upload Image
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => handleImageUpload('imageMain', e.target.files[0])}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
            )}
            <div style={styles.experienceCard}>
              <span style={styles.expNum}>8+</span>
              <span style={styles.expText}>Years of Excellence</span>
            </div>
          </div>
          <div style={styles.collageSub}>
            <img 
              src={imageSub || "/sallon/sallon_4.jpeg"} 
              alt="Salon Reception" 
              style={styles.subImg}
            />
            {editMode && (
              <div style={styles.imgEditOverlay}>
                <input 
                  type="text" 
                  value={imageSub?.startsWith('data:') ? '[Local Uploaded Photo]' : (imageSub || '')} 
                  onChange={(e) => handleTextChange('imageSub', e.target.value)}
                  style={styles.imgLinkInput}
                  placeholder="Paste Image URL"
                />
                <label style={styles.uploadBtn}>
                  Upload Image
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => handleImageUpload('imageSub', e.target.files[0])}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Text Details */}
        <div style={styles.textCol}>
          {/* Subtitle */}
          <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`} style={styles.fieldWrapper}>
            {editMode ? (
              <input 
                type="text" 
                value={subtitle} 
                onChange={(e) => handleTextChange('subtitle', e.target.value)}
                style={styles.subtitleInput}
              />
            ) : (
              <h3 style={styles.aboutSubtitle}>{subtitle}</h3>
            )}
            <span className="edit-indicator">Edit Subtitle</span>
          </div>

          {/* Description */}
          <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`} style={styles.fieldWrapper}>
            {editMode ? (
              <textarea 
                value={description} 
                onChange={(e) => handleTextChange('description', e.target.value)}
                style={styles.descriptionTextarea}
              />
            ) : (
              <p style={styles.aboutDesc}>{description}</p>
            )}
            <span className="edit-indicator">Edit Description</span>
          </div>

          {/* Features */}
          <div style={styles.featuresList}>
            {features.map((feature, idx) => (
              <div key={idx} style={styles.featureItem} className="glass-card">
                <div style={styles.featureIconContainer}>
                  {getIcon(idx)}
                </div>
                <div style={styles.featureTextWrapper}>
                  {/* Feature Title */}
                  <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`}>
                    {editMode ? (
                      <input 
                        type="text" 
                        value={feature.title} 
                        onChange={(e) => handleFeatureChange(idx, 'title', e.target.value)}
                        style={styles.featureTitleInput}
                      />
                    ) : (
                      <h4 style={styles.featureTitle}>{feature.title}</h4>
                    )}
                    <span className="edit-indicator">Edit Title</span>
                  </div>

                  {/* Feature Description */}
                  <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`} style={{ marginTop: '4px' }}>
                    {editMode ? (
                      <textarea 
                        value={feature.desc} 
                        onChange={(e) => handleFeatureChange(idx, 'desc', e.target.value)}
                        style={styles.featureDescTextarea}
                      />
                    ) : (
                      <p style={styles.featureDesc}>{feature.desc}</p>
                    )}
                    <span className="edit-indicator">Edit Description</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  aboutSection: {
    backgroundColor: '#121212',
  },
  editTitleInput: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '2.5rem',
    fontWeight: '500',
    color: '#f5f5f7',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '8px 16px',
    textAlign: 'center',
    width: '100%',
    maxWidth: '500px',
  },
  imageCol: {
    position: 'relative',
    height: '520px',
    '@media (max-width: 768px)': {
      height: '350px',
      marginBottom: '40px',
    }
  },
  collageMain: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '75%',
    height: '80%',
    zIndex: 2,
    borderRadius: '8px',
    overflow: 'hidden',
    border: '1px solid rgba(212, 175, 55, 0.1)',
  },
  mainImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  experienceCard: {
    position: 'absolute',
    bottom: '20px',
    right: '20px',
    backgroundColor: '#0a0a0a',
    border: '1px solid #d4af37',
    borderRadius: '6px',
    padding: '16px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 10px 20px rgba(0, 0, 0, 0.5)',
    zIndex: 5,
  },
  expNum: {
    fontSize: '2.2rem',
    fontFamily: "'Cormorant Garamond', serif",
    fontWeight: '700',
    color: '#d4af37',
    lineHeight: '1',
  },
  expText: {
    fontSize: '0.65rem',
    textTransform: 'uppercase',
    color: '#f5f5f7',
    letterSpacing: '1px',
    marginTop: '4px',
    textAlign: 'center',
    whiteSpace: 'nowrap',
  },
  collageSub: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: '45%',
    height: '55%',
    zIndex: 3,
    borderRadius: '8px',
    overflow: 'hidden',
    border: '4px solid #121212',
    boxShadow: '0 15px 30px rgba(0,0,0,0.5)',
  },
  subImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  textCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  fieldWrapper: {
    width: '100%',
  },
  subtitleInput: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '1.25rem',
    color: '#d4af37',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '8px 12px',
    width: '100%',
  },
  aboutSubtitle: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '1.5rem',
    fontWeight: '300',
    color: '#d4af37',
    letterSpacing: '0.5px',
  },
  descriptionTextarea: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '0.95rem',
    color: '#a0a0a5',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '12px',
    width: '100%',
    minHeight: '120px',
    lineHeight: '1.6',
    resize: 'vertical',
  },
  aboutDesc: {
    fontSize: '0.95rem',
    color: '#a0a0a5',
    lineHeight: '1.7',
  },
  featuresList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginTop: '10px',
  },
  featureItem: {
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-start',
    padding: '20px',
    background: 'rgba(26, 26, 26, 0.4)',
  },
  featureIconContainer: {
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    borderRadius: '6px',
    padding: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTextWrapper: {
    flex: 1,
  },
  featureTitleInput: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#f5f5f7',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '4px 8px',
    width: '100%',
  },
  featureTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#f5f5f7',
    marginBottom: '4px',
  },
  featureDescTextarea: {
    fontSize: '0.85rem',
    color: '#a0a0a5',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '6px 8px',
    width: '100%',
    minHeight: '60px',
  },
  featureDesc: {
    fontSize: '0.88rem',
    color: '#a0a0a5',
    margin: 0,
  },
  imgEditOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '10px',
    padding: '15px',
    zIndex: 10,
  },
  imgLinkInput: {
    width: '90%',
    fontSize: '0.75rem',
    color: '#f5f5f7',
    backgroundColor: '#262626',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '6px 10px',
  },
  uploadBtn: {
    fontSize: '0.75rem',
    color: '#d4af37',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    border: '1px dashed #d4af37',
    borderRadius: '4px',
    padding: '6px 12px',
    cursor: 'pointer',
    textAlign: 'center',
  }
};

if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @media (max-width: 768px) {
      .collage-main {
        width: 100% !important;
        position: relative !important;
        height: 250px !important;
      }
      .collage-sub {
        display: none !important; /* Hide sub collage image on mobile */
      }
      #about .grid-2 {
        grid-template-columns: 1fr !important;
      }
    }
  `;
  document.head.appendChild(style);
}
