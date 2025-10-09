
import React, { useState } from 'react';

const loginStyles = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(120deg, #f5f7fa 0%, #c3cfe2 100%)',
  fontFamily: 'Roboto, Arial, sans-serif',
  position: 'relative',
  overflow: 'hidden',
};

// Les courbes ont été supprimées, fond épuré
const cardStyles = {
  background: '#fff',
  padding: '2.5rem 2.5rem 2rem 2.5rem',
  borderRadius: '18px',
  boxShadow: '0 4px 24px rgba(44,83,100,0.10)',
  width: '100%',
  maxWidth: '370px',
  textAlign: 'center',
  border: '1px solid #eaeaea',
  opacity: 1,
};

const inputStyles = {
  width: '100%',
  padding: '0.75rem',
  margin: '0.5rem 0 1rem 0',
  borderRadius: '8px',
  border: '1px solid #eaeaea',
  fontSize: '1rem',
  background: '#f7f7f7',
  color: '#222831',
  boxShadow: 'none',
};

const labelStyles = {
  display: 'block',
  marginBottom: '0.25rem',
  fontWeight: 'bold',
  color: '#2c5364',
  textAlign: 'left',
  letterSpacing: '0.5px',
};

const buttonStyles = {
  width: '100%',
  padding: '0.85rem',
  background: 'linear-gradient(90deg, #ff6e40 0%, #ffb86c 100%)',
  color: '#fff',
  border: 'none',
  borderRadius: '10px',
  fontWeight: 'bold',
  fontSize: '1.1rem',
  cursor: 'pointer',
  boxShadow: '0 2px 8px rgba(255,110,64,0.10)',
  letterSpacing: '1px',
  textTransform: 'uppercase',
  transition: 'transform 0.2s, box-shadow 0.2s',
};

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [page, setPage] = useState('login');

  // Simulated hidden database (in-memory, not visible to user)
  const [db, setDb] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDb([...db, { email, password }]);
    setSubmitted(true);
    setPage('menu');
  };

  // Navigation handler
  const handleNav = (target) => setPage(target);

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

  // Menu inspiré de Strava
  return (
    <div style={{ background: '#111', minHeight: '100vh', fontFamily: 'Roboto, Arial, sans-serif' }}>
      <nav style={{ display: 'flex', alignItems: 'center', padding: '0 2rem', height: '64px', background: '#000', borderBottom: '1px solid #222' }}>
        <span
          style={{ color: '#fff', fontWeight: 'bold', fontSize: '2rem', letterSpacing: '2px', marginRight: '2rem', fontFamily: 'Arial Black, Arial, sans-serif', textTransform: 'uppercase', cursor: 'pointer' }}
          onClick={() => page !== 'menu' ? setPage('menu') : null}
        >PACE&nbsp;UP</span>
        <div style={{ display: 'flex', gap: '6rem', flex: 1, justifyContent: 'center' }}>
          <span style={{ color: '#fff', fontSize: '1.1rem', cursor: 'pointer' }} onClick={() => handleNav('activites')}>Mes activités</span>
          <span style={{ color: '#fff', fontSize: '1.1rem', cursor: 'pointer' }} onClick={() => handleNav('mon-classement')}>Mon classement</span>
          <span style={{ color: '#fff', fontSize: '1.1rem', cursor: 'pointer' }} onClick={() => handleNav('classement-general')}>Classement général</span>
          <span style={{ color: '#fff', fontSize: '1.1rem', cursor: 'pointer' }} onClick={() => handleNav('missions')}>Missions</span>
        </div>
      </nav>
      <main style={{ color: '#fff', padding: '4rem 0', textAlign: 'center', minHeight: 'calc(100vh - 64px)' }}>
        {/* Pages secondaires sans titre ni texte */}
      </main>
    </div>
  );
}

export default App;