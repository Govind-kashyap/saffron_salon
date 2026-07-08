import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export default function Services({ data, editMode, onUpdate }) {
  const { services } = data;

  const handleServiceChange = (catIdx, itemIdx, field, val) => {
    const updatedServices = [...services];
    updatedServices[catIdx].items[itemIdx] = {
      ...updatedServices[catIdx].items[itemIdx],
      [field]: val
    };
    onUpdate({
      ...data,
      services: updatedServices
    });
  };

  const handleCategoryTitleChange = (catIdx, val) => {
    const updatedServices = [...services];
    updatedServices[catIdx].category = val;
    onUpdate({
      ...data,
      services: updatedServices
    });
  };

  const deleteService = (catIdx, itemIdx) => {
    const updatedServices = [...services];
    updatedServices[catIdx].items.splice(itemIdx, 1);
    onUpdate({
      ...data,
      services: updatedServices
    });
  };

  const addService = (catIdx) => {
    const updatedServices = [...services];
    updatedServices[catIdx].items.push({
      name: "New Custom Service",
      price: "₹300",
      desc: "Short description of the service details."
    });
    onUpdate({
      ...data,
      services: updatedServices
    });
  };

  return (
    <section id="services" style={styles.servicesSection}>
      <div className="section-header">
        <span className="section-subtitle">Our Menu</span>
        <h2 className="section-title">Premium Salon Services</h2>
      </div>

      <div className="grid-2" style={styles.servicesGrid}>
        {services.map((cat, catIdx) => (
          <div key={catIdx} style={styles.categoryCard} className="glass-card">
            {/* Category Header */}
            <div style={styles.categoryHeader}>
              <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`} style={{ flex: 1 }}>
                {editMode ? (
                  <input 
                    type="text" 
                    value={cat.category} 
                    onChange={(e) => handleCategoryTitleChange(catIdx, e.target.value)}
                    style={styles.categoryTitleInput}
                  />
                ) : (
                  <h3 style={styles.categoryTitle}>{cat.category}</h3>
                )}
                <span className="edit-indicator">Edit Category</span>
              </div>
              
              {editMode && (
                <button 
                  onClick={() => addService(catIdx)}
                  style={styles.addBtn}
                  title="Add new service to this category"
                >
                  <Plus size={16} />
                  <span>Add Service</span>
                </button>
              )}
            </div>

            {/* Services List */}
            <div style={styles.servicesList}>
              {cat.items.length === 0 ? (
                <p style={styles.noServices}>No services in this category. Click "Add Service" to create one.</p>
              ) : (
                cat.items.map((item, itemIdx) => (
                  <div key={itemIdx} style={styles.serviceItem}>
                    <div style={styles.serviceMainLine}>
                      {/* Service Name */}
                      <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`} style={{ flex: 1 }}>
                        {editMode ? (
                          <input 
                            type="text" 
                            value={item.name} 
                            onChange={(e) => handleServiceChange(catIdx, itemIdx, 'name', e.target.value)}
                            style={styles.serviceNameInput}
                          />
                        ) : (
                          <span style={styles.serviceName}>{item.name}</span>
                        )}
                        <span className="edit-indicator">Edit Name</span>
                      </div>

                      {/* Spacer dots */}
                      <div style={styles.dotsSpacer}></div>

                      {/* Service Price */}
                      <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`}>
                        {editMode ? (
                          <input 
                            type="text" 
                            value={item.price} 
                            onChange={(e) => handleServiceChange(catIdx, itemIdx, 'price', e.target.value)}
                            style={styles.servicePriceInput}
                          />
                        ) : (
                          <span style={styles.servicePrice}>{item.price}</span>
                        )}
                        <span className="edit-indicator">Edit Price</span>
                      </div>

                      {/* Delete Button */}
                      {editMode && (
                        <button 
                          onClick={() => deleteService(catIdx, itemIdx)}
                          style={styles.deleteBtn}
                          title="Delete Service"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>

                    {/* Service Description */}
                    <div className={`editable-container ${editMode ? 'edit-mode-active' : ''}`} style={{ marginTop: '4px' }}>
                      {editMode ? (
                        <textarea 
                          value={item.desc} 
                          onChange={(e) => handleServiceChange(catIdx, itemIdx, 'desc', e.target.value)}
                          style={styles.serviceDescTextarea}
                        />
                      ) : (
                        <p style={styles.serviceDesc}>{item.desc}</p>
                      )}
                      <span className="edit-indicator">Edit Description</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  servicesSection: {
    backgroundColor: '#0a0a0a',
  },
  servicesGrid: {
    alignItems: 'start',
    gap: '30px',
  },
  categoryCard: {
    background: 'rgba(18, 18, 18, 0.6)',
    padding: '35px',
    border: '1px solid rgba(212, 175, 55, 0.12)',
  },
  categoryHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
    paddingBottom: '12px',
    gap: '15px',
  },
  categoryTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.8rem',
    color: '#d4af37',
    fontWeight: '600',
    letterSpacing: '1px',
    margin: 0,
  },
  categoryTitleInput: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.6rem',
    color: '#d4af37',
    fontWeight: '600',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '4px 8px',
    width: '100%',
  },
  addBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    color: '#d4af37',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    borderRadius: '4px',
    padding: '6px 12px',
    fontSize: '0.75rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  servicesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  noServices: {
    fontSize: '0.9rem',
    color: '#6e6e73',
    textAlign: 'center',
    fontStyle: 'italic',
    padding: '20px 0',
  },
  serviceItem: {
    display: 'flex',
    flexDirection: 'column',
  },
  serviceMainLine: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
  },
  serviceName: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '1.05rem',
    fontWeight: '600',
    color: '#f5f5f7',
  },
  serviceNameInput: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#f5f5f7',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '4px 8px',
    width: '100%',
  },
  dotsSpacer: {
    flex: 1,
    borderBottom: '1px dotted rgba(255, 255, 255, 0.15)',
    height: '14px',
  },
  servicePrice: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '1.05rem',
    fontWeight: '700',
    color: '#d4af37',
    whiteSpace: 'nowrap',
  },
  servicePriceInput: {
    fontSize: '0.95rem',
    fontWeight: '700',
    color: '#d4af37',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '4px 8px',
    width: '80px',
    textAlign: 'right',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: '#ff4d4d',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4px',
    borderRadius: '4px',
    transition: 'all 0.2s ease',
  },
  serviceDesc: {
    fontSize: '0.85rem',
    color: '#a0a0a5',
    margin: '4px 0 0 0',
  },
  serviceDescTextarea: {
    fontSize: '0.8rem',
    color: '#a0a0a5',
    backgroundColor: '#1a1a1a',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    padding: '6px 8px',
    width: '100%',
    minHeight: '50px',
  }
};
