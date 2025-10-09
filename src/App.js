
import React, { useState } from 'react';

const loginStyles = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(120deg, #f5f7fa 0%, #c3cfe2 100%)',
  fontFamily: 'Roboto, Arial, sans-serif',
  padding: '0',
};

const cardStyles = {
  background: '#fff',
  borderRadius: '18px',
  boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
  padding: '2rem 1rem',
  width: '95vw',
  maxWidth: '370px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const inputStyles = {
  width: '100%',
  padding: '0.8rem',
  margin: '0.5rem 0 1.2rem 0',
  borderRadius: '8px',
  border: '1px solid #c3cfe2',
  fontSize: '1rem',
  outline: 'none',
  boxSizing: 'border-box',
};

const labelStyles = {
  color: '#222831',
  fontWeight: 'bold',
  fontSize: '1rem',
  marginBottom: '0.2rem',
  display: 'block',
};

const buttonStyles = {
  width: '100%',
  background: 'linear-gradient(90deg, #ff6e40 0%, #ffb86c 100%)',
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  padding: '0.9rem',
  fontWeight: 'bold',
  fontSize: '1.1rem',
  boxShadow: '0 2px 8px rgba(255,110,64,0.10)',
  cursor: 'pointer',
  marginTop: '1rem',
  transition: 'all 0.2s',
};

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [page, setPage] = useState('login');
  const [menuOpen, setMenuOpen] = useState(false);

  // Simulated hidden database (in-memory, not visible to user)
  const [db, setDb] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDb([...db, { email, password }]);
    setSubmitted(true);
    setPage('menu');
  };

  // Navigation handler
  const handleNav = (target) => {
    setPage(target);
    setMenuOpen(false);
  };

  if (page === 'login') {
    return (
      <div style={loginStyles}>
        <div style={cardStyles}>
          <h2 style={{ color: '#ff6e40', marginBottom: '1.5rem', fontWeight:700, letterSpacing:'1px' }}>Connexion</h2>
          <form onSubmit={handleSubmit}>
            <div>
              <label style={labelStyles} htmlFor="email">Adresse mail</label>
              <input
                style={inputStyles}
                id="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="exemple@email.com"
              />
            </div>
            <div>
              <label style={labelStyles} htmlFor="password">Mot de passe</label>
              <input
                style={inputStyles}
                id="password"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>
            <button style={buttonStyles} type="submit"
              onMouseOver={e => {e.target.style.transform='scale(1.03)';e.target.style.boxShadow='0 4px 16px #ffb86c55'}}
              onMouseOut={e => {e.target.style.transform='scale(1)';e.target.style.boxShadow='0 2px 8px rgba(255,110,64,0.10)'}}
            >Confirmer</button>
          </form>
        </div>
      </div>
    );
  }

  // Menu mobile avec hamburger
  return (
    <div style={{ background: 'linear-gradient(120deg, #f5f7fa 0%, #c3cfe2 100%)', minHeight: '100vh', fontFamily: 'Roboto, Arial, sans-serif', position: 'relative', maxWidth: '430px', margin: '0 auto', boxShadow: '0 0 24px 0 rgba(0,0,0,0.08)' }}>
      <nav style={{ display: 'flex', alignItems: 'center', padding: '0 1rem', height: '64px', background: '#222831', borderBottom: '1px solid #ff6e40', position: 'relative' }}>
        <span
          style={{ color: '#ff6e40', fontWeight: 'bold', fontSize: '2rem', letterSpacing: '2px', fontFamily: 'Arial Black, Arial, sans-serif', textTransform: 'uppercase', cursor: 'pointer' }}
          onClick={() => page !== 'menu' ? setPage('menu') : null}
        >PACE&nbsp;UP</span>
        <button
          style={{ background: 'none', border: 'none', marginLeft: 'auto', cursor: 'pointer', padding: '0.5rem' }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Ouvrir le menu"
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect y="7" width="32" height="3.5" rx="2" fill="#ff6e40" />
            <rect y="14" width="32" height="3.5" rx="2" fill="#ff6e40" />
            <rect y="21" width="32" height="3.5" rx="2" fill="#ff6e40" />
          </svg>
        </button>
        {menuOpen && (
          <div style={{ position: 'absolute', top: '64px', right: 0, left: 0, background: '#fff', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', borderRadius: '0 0 18px 18px', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1.5rem 0' }}>
            <span style={{ color: '#222831', background: '#ffb86c', borderRadius: '6px', padding: '1rem 2rem', fontSize: '1.2rem', cursor: 'pointer', fontWeight: 'bold', marginBottom: '1rem', width: '90vw', maxWidth: '370px', textAlign: 'center' }} onClick={() => handleNav('activites')}>Mes activités</span>
            <span style={{ color: '#222831', background: '#ffb86c', borderRadius: '6px', padding: '1rem 2rem', fontSize: '1.2rem', cursor: 'pointer', fontWeight: 'bold', marginBottom: '1rem', width: '90vw', maxWidth: '370px', textAlign: 'center' }} onClick={() => handleNav('mon-classement')}>Mon classement</span>
            <span style={{ color: '#222831', background: '#ffb86c', borderRadius: '6px', padding: '1rem 2rem', fontSize: '1.2rem', cursor: 'pointer', fontWeight: 'bold', marginBottom: '1rem', width: '90vw', maxWidth: '370px', textAlign: 'center' }} onClick={() => handleNav('classement-general')}>Classement général</span>
            <span style={{ color: '#222831', background: '#ffb86c', borderRadius: '6px', padding: '1rem 2rem', fontSize: '1.2rem', cursor: 'pointer', fontWeight: 'bold', width: '90vw', maxWidth: '370px', textAlign: 'center' }} onClick={() => handleNav('missions')}>Missions</span>
          </div>
        )}
      </nav>
      <main style={{ color: '#222831', padding: '2rem 0', textAlign: 'center', minHeight: 'calc(100vh - 64px)' }}>
        {/* Pages secondaires sans titre ni texte */}
      </main>
    </div>
  );
}

export default App;