import React, { useState, useEffect } from 'react';
import { X, ZoomIn, Plus, Trash2, Upload, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Work({ data, editMode, onUpdate }) {
  const { work } = data;
  const [filter, setFilter] = useState('all');
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const categories = ['all', 'bridal', 'haircut', 'nails'];

  const filteredWork = filter === 'all' 
    ? work 
    : work.filter(item => item.category === filter);

  // Slider State
  const itemsPerPage = 6;
  const [slideIndex, setSlideIndex] = useState(0);

  // Reset slide index when filter changes
  useEffect(() => {
    setSlideIndex(0);
  }, [filter]);

  const totalSlides = Math.ceil(filteredWork.length / itemsPerPage) || 1;
  const currentWorkSlice = filteredWork.slice(
    slideIndex * itemsPerPage,
    (slideIndex + 1) * itemsPerPage
  );

  const handleNextSlide = () => {
    if (slideIndex < totalSlides - 1) {
      setSlideIndex(prev => prev + 1);
    } else {
      setSlideIndex(0); // wrap around
    }
  };

  const handlePrevSlide = () => {
    if (slideIndex > 0) {
      setSlideIndex(prev => prev - 1);
    } else {
      setSlideIndex(totalSlides - 1); // wrap around
    }
  };

  const handleItemChange = (id, field, val) => {
    const updatedWork = work.map(item => {
      if (item.id === id) {
        return { ...item, [field]: val };
      }
      return item;
    });
    onUpdate({
      ...data,
      work: updatedWork
    });
  };

  const deleteWorkItem = (id) => {
    const updatedWork = work.filter(item => item.id !== id);
    onUpdate({
      ...data,
      work: updatedWork
    });
  };

  const addWorkItem = () => {
    const newItem = {
      id: Date.now(),
      title: "New Client Makeover",
      category: filter === 'all' ? 'haircut' : filter,
      image: "/men hair/IMG_0660.PNG",
      desc: "Short description of the styling art."
    };
    onUpdate({
      ...data,
      work: [newItem, ...work]
    });
  };

  const handleImageUpload = (id, file) => {
    if (!file) return;
    
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 600;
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
        
        const dataUrl = canvas.toDataURL('image/jpeg', 0.6);
        handleItemChange(id, 'image', dataUrl);
      };
    };
  };

  return (
    <section id="work" style={styles.workSection}>
      <div className="section-header">
        <span className="section-subtitle">Our Gallery</span>
        <h2 className="section-title">Showcasing Our Craft</h2>
      </div>

      {/* Filter Menu */}
      <div style={styles.filterMenu}>
        {categories.map((cat) => (
          <button 
            key={cat} 
            onClick={() => setFilter(cat)}
            style={{
              ...styles.filterBtn,
              ...(filter === cat ? styles.filterBtnActive : {})
            }}
          >
            {cat}
          </button>
        ))}

        {editMode && (
          <button onClick={addWorkItem} style={styles.addBtn} title="Add Portfolio Item">
            <Plus size={16} />
            <span>Add Work</span>
          </button>
        )}
      </div>

      {/* Slider View Container */}
      <div style={styles.sliderContainer}>
        {/* Left Arrow Button */}
        {totalSlides > 1 && (
          <button 
            onClick={handlePrevSlide} 
            style={styles.arrowLeft} 
            className="slider-arrow-btn"
            title="Previous Slide"
          >
            <ChevronLeft size={24} color="#d4af37" />
          </button>
        )}

        {/* Grid of Work Items */}
        <div style={styles.galleryGrid}>
          {currentWorkSlice.map((item, idx) => {
            const absoluteIndex = slideIndex * itemsPerPage + idx;
            return (
              <div key={item.id} style={styles.galleryItem} className="fade-in">
                {/* Gallery Image */}
                <div style={styles.imageWrapper}>
                  <img src={item.image} alt={item.title} style={styles.image} />
                  
                  {/* Image Overlay */}
                  <div 
                    style={styles.imageOverlay} 
                    className="gallery-overlay"
                    onClick={() => !editMode && setActiveImageIndex(absoluteIndex)}
                  >
                    {!editMode && <ZoomIn size={36} color="#d4af37" />}
                  </div>

                  {/* Category tag */}
                  <span style={styles.categoryTag}>{item.category}</span>

                  {/* Delete Button (Edit Mode Only) */}
                  {editMode && (
                    <button 
                      onClick={() => deleteWorkItem(item.id)}
                      style={styles.deleteBtn}
                      title="Delete Portfolio Item"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                {/* Title & Desc Details */}
                <div style={styles.itemMeta}>
                  {/* Item Title */}
                  <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`}>
                    {editMode ? (
                      <input 
                        type="text" 
                        value={item.title} 
                        onChange={(e) => handleItemChange(item.id, 'title', e.target.value)}
                        style={styles.editTitleInput}
                      />
                    ) : (
                      <h4 style={styles.itemTitle}>{item.title}</h4>
                    )}
                    <span className="edit-indicator">Edit Title</span>
                  </div>

                  {/* Item Image Link and Uploader (Edit Mode Only) */}
                  {editMode && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                      {/* Category Selection */}
                      <div className="editable-container edit-mode-active">
                        <select
                          value={item.category}
                          onChange={(e) => handleItemChange(item.id, 'category', e.target.value)}
                          style={styles.editSelect}
                        >
                          <option value="bridal">bridal</option>
                          <option value="haircut">haircut</option>
                          <option value="nails">nails</option>
                        </select>
                        <span className="edit-indicator">Edit Category</span>
                      </div>

                      {/* Text URL */}
                      <div className="editable-container edit-mode-active">
                        <input 
                          type="text" 
                          value={item.image.startsWith('data:') ? '[Local Uploaded Photo]' : item.image} 
                          onChange={(e) => handleItemChange(item.id, 'image', e.target.value)}
                          style={styles.editLinkInput}
                          placeholder="Paste Image URL"
                        />
                        <span className="edit-indicator">Edit Image Link</span>
                      </div>

                      {/* Uploader File input */}
                      <div className="editable-container edit-mode-active" style={styles.uploadWrapper}>
                        <Upload size={14} color="#d4af37" />
                        <input 
                          type="file" 
                          accept="image/*"
                          onChange={(e) => handleImageUpload(item.id, e.target.files[0])}
                          style={styles.fileInput}
                        />
                        <span className="edit-indicator">Upload Local Image</span>
                      </div>
                    </div>
                  )}

                  {/* Item Description */}
                  <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`} style={{ marginTop: '6px' }}>
                    {editMode ? (
                      <textarea 
                        value={item.desc} 
                        onChange={(e) => handleItemChange(item.id, 'desc', e.target.value)}
                        style={styles.editDescInput}
                      />
                    ) : (
                      <p style={styles.itemDesc}>{item.desc}</p>
                    )}
                    <span className="edit-indicator">Edit Description</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Arrow Button */}
        {totalSlides > 1 && (
          <button 
            onClick={handleNextSlide} 
            style={styles.arrowRight} 
            className="slider-arrow-btn"
            title="Next Slide"
          >
            <ChevronRight size={24} color="#d4af37" />
          </button>
        )}
      </div>

      {/* Slide dots indicators */}
      {totalSlides > 1 && (
        <div style={styles.dotsRow}>
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setSlideIndex(idx)}
              style={{
                ...styles.dot,
                ...(slideIndex === idx ? styles.dotActive : {})
              }}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {activeImageIndex !== null && !editMode && (
        <div style={styles.lightbox} onClick={() => setActiveImageIndex(null)}>
          <button style={styles.closeBtn} onClick={() => setActiveImageIndex(null)}>
            <X size={30} color="#fff" />
          </button>
          
          <div style={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <img 
              src={filteredWork[activeImageIndex].image} 
              alt={filteredWork[activeImageIndex].title} 
              style={styles.lightboxImg}
            />
            <div style={styles.lightboxMeta}>
              <h3 style={styles.lightboxTitle}>{filteredWork[activeImageIndex].title}</h3>
              <p style={styles.lightboxDesc}>{filteredWork[activeImageIndex].desc}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const styles = {
  workSection: {
    backgroundColor: '#121212',
    position: 'relative',
  },
  filterMenu: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '40px',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  filterBtn: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '0.85rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    backgroundColor: '#1a1a1a',
    color: '#a0a0a5',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '10px 20px',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  filterBtnActive: {
    backgroundColor: '#d4af37',
    color: '#000',
    borderColor: '#d4af37',
  },
  addBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    color: '#d4af37',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    borderRadius: '4px',
    padding: '10px 20px',
    fontSize: '0.85rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  sliderContainer: {
    position: 'relative',
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 50px', // leave spacing on left/right for floating arrows
  },
  arrowLeft: {
    position: 'absolute',
    top: '50%',
    left: 0,
    transform: 'translateY(-50%)',
    backgroundColor: 'rgba(18, 18, 18, 0.8)',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    borderRadius: '50%',
    width: '42px',
    height: '42px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 10,
    transition: 'all 0.3s ease',
  },
  arrowRight: {
    position: 'absolute',
    top: '50%',
    right: 0,
    transform: 'translateY(-50%)',
    backgroundColor: 'rgba(18, 18, 18, 0.8)',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    borderRadius: '50%',
    width: '42px',
    height: '42px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 10,
    transition: 'all 0.3s ease',
  },
  galleryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '30px',
    '@media (max-width: 1024px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    }
  },
  galleryItem: {
    backgroundColor: '#1a1a1a',
    border: '1px solid rgba(212, 175, 55, 0.1)',
    borderRadius: '8px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
  },
  imageWrapper: {
    position: 'relative',
    height: '320px',
    overflow: 'hidden',
    cursor: 'pointer',
    backgroundColor: '#000',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    transition: 'transform 0.6s ease',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.4)',
    opacity: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 0.3s ease',
  },
  categoryTag: {
    position: 'absolute',
    top: '15px',
    left: '15px',
    backgroundColor: 'rgba(10,10,10,0.85)',
    color: '#d4af37',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    fontSize: '0.7rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    padding: '4px 10px',
    borderRadius: '4px',
    pointerEvents: 'none',
  },
  deleteBtn: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    backgroundColor: 'rgba(255, 77, 77, 0.95)',
    color: '#fff',
    border: 'none',
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 10,
    boxShadow: '0 3px 6px rgba(0,0,0,0.3)',
  },
  itemMeta: {
    padding: '20px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  itemTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.4rem',
    color: '#f5f5f7',
    margin: '0 0 6px 0',
  },
  editTitleInput: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.25rem',
    color: '#f5f5f7',
    backgroundColor: '#262626',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '4px 8px',
    width: '100%',
  },
  editSelect: {
    fontSize: '0.8rem',
    color: '#f5f5f7',
    backgroundColor: '#262626',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '4px 8px',
    width: '100%',
  },
  editLinkInput: {
    fontSize: '0.75rem',
    color: '#a0a0a5',
    backgroundColor: '#262626',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '4px 8px',
    width: '100%',
  },
  uploadWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#262626',
    border: '1px dashed #d4af37',
    borderRadius: '4px',
    padding: '4px 8px',
  },
  fileInput: {
    fontSize: '0.75rem',
    color: '#a0a0a5',
    background: 'none',
    border: 'none',
    width: '100%',
    cursor: 'pointer',
  },
  editDescInput: {
    fontSize: '0.8rem',
    color: '#a0a0a5',
    backgroundColor: '#262626',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '6px 8px',
    width: '100%',
    minHeight: '50px',
  },
  itemDesc: {
    fontSize: '0.85rem',
    color: '#a0a0a5',
    margin: 0,
  },
  dotsRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '8px',
    marginTop: '24px',
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#3a3a3c',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    transition: 'all 0.3s ease',
  },
  dotActive: {
    backgroundColor: '#d4af37',
    width: '24px',
    borderRadius: '4px',
  },
  lightbox: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(5, 5, 5, 0.95)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  },
  closeBtn: {
    position: 'absolute',
    top: '30px',
    right: '30px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  lightboxContent: {
    maxWidth: '85%',
    maxHeight: '85%',
    backgroundColor: '#121212',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    borderRadius: '8px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  lightboxImg: {
    maxWidth: '100%',
    maxHeight: '70vh',
    objectFit: 'contain',
  },
  lightboxMeta: {
    padding: '24px',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
  },
  lightboxTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.8rem',
    color: '#d4af37',
    margin: '0 0 6px 0',
  },
  lightboxDesc: {
    fontSize: '0.95rem',
    color: '#a0a0a5',
    margin: 0,
  }
};

// Injection of CSS hover animations for arrows & zoom
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    .gallery-overlay:hover {
      opacity: 1 !important;
    }
    div:hover > img {
      transform: scale(1.04) !important;
    }
    .slider-arrow-btn:hover {
      background-color: rgba(212, 175, 55, 0.15) !important;
      border-color: #d4af37 !important;
    }
    @media (max-width: 768px) {
      #work .slider-container {
        padding: 0 !important;
      }
      .slider-arrow-btn {
        display: none !important; /* Hide arrows on small screens, dots remain functional */
      }
      #work .gallery-grid {
        grid-template-columns: 1fr !important;
      }
    }
  `;
  document.head.appendChild(style);
}
