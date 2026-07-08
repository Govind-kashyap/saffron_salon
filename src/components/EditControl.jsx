import React, { useState } from 'react';
import { Edit2, Eye, RotateCcw, Download, Info, Lock, Unlock, LogOut, Key } from 'lucide-react';

export default function EditControl({ editMode, setEditMode, isAdmin, setIsAdmin, onReset, onExport }) {
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (email === 'saffronshine3@gmail.com' && password === 'saffron@4565') {
      setIsAdmin(true);
      setShowLogin(false);
      setEmail('');
      setPassword('');
    } else {
      setError('Invalid email or password!');
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout from Admin panel?')) {
      setIsAdmin(false);
      setEditMode(false);
    }
  };

  return (
    <div style={styles.floatingPanel}>
      <div style={styles.panelHeader}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {isAdmin ? <Unlock size={14} color="#d4af37" /> : <Lock size={14} color="#6e6e73" />}
          <span style={styles.panelTitle}>
            {isAdmin ? 'Admin Dashboard' : 'Salon Panel'}
          </span>
        </div>
        <div style={styles.infoBadge} title="Protected panel. Login as administrator to customize text, rates, and previous styling works.">
          <Info size={14} color="#d4af37" />
        </div>
      </div>

      {/* 1. NOT LOGGED IN - DEFAULT ACCESS TRIGGER */}
      {!isAdmin && !showLogin && (
        <button 
          onClick={() => setShowLogin(true)} 
          style={styles.adminLoginTrigger}
        >
          <Key size={14} />
          <span>Login as Admin</span>
        </button>
      )}

      {/* 2. LOGIN CARD */}
      {!isAdmin && showLogin && (
        <form onSubmit={handleLoginSubmit} style={styles.loginForm}>
          <div style={styles.formTitle}>Admin Authentication</div>
          
          <div style={styles.inputGroup}>
            <label style={styles.inputLabel}>Admin Email</label>
            <input 
              type="email" 
              required
              placeholder="saffronshine3@gmail.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.loginInput}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.inputLabel}>Password</label>
            <input 
              type="password" 
              required
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.loginInput}
            />
          </div>

          {error && <div style={styles.errorText}>{error}</div>}

          <div style={styles.btnRow}>
            <button 
              type="button" 
              onClick={() => { setShowLogin(false); setError(''); }} 
              style={styles.btnCancel}
            >
              Cancel
            </button>
            <button type="submit" style={styles.btnLogin}>
              Log In
            </button>
          </div>
        </form>
      )}

      {/* 3. LOGGED IN - CONTROLS */}
      {isAdmin && (
        <div style={styles.loggedPanel}>
          <div style={styles.controlsGroup}>
            {/* Toggle Edit Mode */}
            <button 
              onClick={() => setEditMode(!editMode)} 
              style={{
                ...styles.btn,
                ...(editMode ? styles.btnActive : styles.btnInactive)
              }}
              title={editMode ? "Switch to Live View" : "Enable Editing"}
            >
              {editMode ? <Eye size={16} /> : <Edit2 size={16} />}
              <span>{editMode ? "Live View" : "Edit Mode"}</span>
            </button>

            {/* Reset Configuration */}
            <button 
              onClick={onReset} 
              style={styles.btnSecondary}
              title="Reset to original Saffron Shine details"
            >
              <RotateCcw size={15} />
              <span>Reset</span>
            </button>

            {/* Export JSON Config */}
            <button 
              onClick={onExport} 
              style={styles.btnSecondary}
              title="Download edited configuration as a JSON file"
            >
              <Download size={15} />
              <span>Export</span>
            </button>
          </div>

          {editMode && (
            <div style={styles.editNotice}>
              ⚠️ <strong>Edit Mode Active:</strong> Click on any dotted box to change the text!
            </div>
          )}

          {/* Logout Trigger */}
          <button onClick={handleLogout} style={styles.logoutBtn}>
            <LogOut size={13} />
            <span>Admin Logout</span>
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  floatingPanel: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    backgroundColor: 'rgba(18, 18, 18, 0.98)',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    borderRadius: '12px',
    padding: '16px',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.6), 0 0 15px rgba(212, 175, 55, 0.15)',
    zIndex: 9999,
    width: '280px',
    backdropFilter: 'blur(12px)',
    fontFamily: "'Outfit', sans-serif",
    transition: 'all 0.3s ease',
  },
  panelHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    paddingBottom: '8px',
  },
  panelTitle: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: '#f5f5f7',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  infoBadge: {
    cursor: 'help',
    display: 'flex',
    alignItems: 'center',
  },
  adminLoginTrigger: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    backgroundColor: 'rgba(212, 175, 55, 0.05)',
    color: '#d4af37',
    fontWeight: '600',
    fontSize: '0.8rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  loginForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  formTitle: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#d4af37',
    marginBottom: '4px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  inputLabel: {
    fontSize: '0.7rem',
    color: '#a0a0a5',
    textTransform: 'uppercase',
  },
  loginInput: {
    padding: '8px 10px',
    backgroundColor: '#121212',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '4px',
    color: '#f5f5f7',
    fontSize: '0.8rem',
  },
  errorText: {
    fontSize: '0.75rem',
    color: '#ff4d4d',
    textAlign: 'center',
  },
  btnRow: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '8px',
    marginTop: '6px',
  },
  btnCancel: {
    padding: '6px 12px',
    fontSize: '0.75rem',
    borderRadius: '4px',
    border: 'none',
    backgroundColor: 'transparent',
    color: '#a0a0a5',
    cursor: 'pointer',
  },
  btnLogin: {
    padding: '6px 14px',
    fontSize: '0.75rem',
    fontWeight: '600',
    borderRadius: '4px',
    border: 'none',
    backgroundColor: '#d4af37',
    color: '#000',
    cursor: 'pointer',
  },
  loggedPanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  controlsGroup: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  btn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '8px 12px',
    fontSize: '0.8rem',
    fontWeight: '600',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    flex: '1 0 100%', // full width
  },
  btnActive: {
    backgroundColor: '#d4af37',
    color: '#000',
  },
  btnInactive: {
    backgroundColor: '#262626',
    color: '#f5f5f7',
  },
  btnSecondary: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '8px 12px',
    fontSize: '0.75rem',
    fontWeight: '500',
    borderRadius: '6px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    backgroundColor: 'transparent',
    color: '#a0a0a5',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    flex: '1',
  },
  editNotice: {
    fontSize: '0.7rem',
    color: '#d4af37',
    textAlign: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    padding: '6px',
    borderRadius: '4px',
    lineHeight: '1.4',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#ff4d4d',
    fontSize: '0.75rem',
    fontWeight: '600',
    padding: '8px 0 0 0',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    cursor: 'pointer',
    width: '100%',
    textAlign: 'center',
  }
};
