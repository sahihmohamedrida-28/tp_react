import React, { useState, useEffect } from 'react';
import UserList from './components/UserList';
import SearchBox from './components/SearchBox';
import Loader from './components/Loader';

function App() {
  const [users, setUsers] = useState([]);
  const [searchfield, setSearchfield] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        if (!response.ok) throw new Error('Erreur API');
        return response.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (user) => {
    setFavorites(prev =>
      prev.some(f => f.id === user.id)
        ? prev.filter(f => f.id !== user.id)
        : [...prev, user]
    );
  };

  const filteredUsers = (showFavoritesOnly ? favorites : users)
    .filter(user =>
      user.name.toLowerCase().includes(searchfield.toLowerCase())
    );

  if (loading) return <Loader />;

  if (error) return (
    <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>
      ❌ Erreur : {error}
    </div>
  );

  return (
    <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '2.5rem', color: '#0F6E56', marginBottom: '10px' }}>
        👤 User Explorer
      </h1>

      <SearchBox searchChange={(e) => setSearchfield(e.target.value)} />

      <button
        onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
        style={{
          margin: '10px',
          padding: '8px 20px',
          borderRadius: '8px',
          border: '2px solid gold',
          background: showFavoritesOnly ? 'gold' : 'white',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 'bold'
        }}
      >
        {showFavoritesOnly ? '⭐ Favoris uniquement' : '☆ Voir tous'}
      </button>

      <p style={{ color: '#888', fontSize: '13px' }}>
        {filteredUsers.length} utilisateur(s) trouvé(s) — {favorites.length} favori(s)
      </p>

      <div style={{
        overflow: 'auto',
        border: '2px solid #0F6E56',
        borderRadius: '12px',
        maxHeight: '600px',
        margin: '0 auto',
        maxWidth: '900px',
        padding: '10px'
      }}>
        {filteredUsers.length === 0
          ? <p style={{ padding: '2rem', color: '#aaa' }}>Aucun utilisateur trouvé.</p>
          : <UserList
              users={filteredUsers}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
        }
      </div>
    </div>
  );
}

export default App;