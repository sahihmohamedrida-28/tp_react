import React from 'react';

const UserCard = ({ user, isFavorite, onToggleFavorite }) => {
  return (
    <div style={{
      background: isFavorite ? '#fff9e6' : '#f0faf5',
      border: isFavorite ? '2px solid gold' : '1px solid #ccc',
      borderRadius: '12px',
      padding: '16px',
      margin: '10px',
      width: '200px',
      textAlign: 'center',
      display: 'inline-block',
      verticalAlign: 'top',
      boxShadow: '2px 2px 8px rgba(0,0,0,0.1)'
    }}>
      <img
        src={`https://robohash.org/${user.id}?size=100x100`}
        alt={user.name}
        style={{ borderRadius: '50%', width: '80px', height: '80px', background: '#d4f5e9' }}
      />
      <h3 style={{ fontSize: '14px', margin: '8px 0 4px' }}>{user.name}</h3>
      <p style={{ fontSize: '12px', color: '#555', margin: '2px 0' }}>📧 {user.email}</p>
      <p style={{ fontSize: '12px', color: '#555', margin: '2px 0' }}>📍 {user.address.city}</p>
      <button
        onClick={() => onToggleFavorite(user)}
        style={{
          marginTop: '10px',
          padding: '6px 14px',
          borderRadius: '6px',
          border: 'none',
          background: isFavorite ? 'gold' : '#ddd',
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        {isFavorite ? '⭐ Favori' : '☆ Ajouter'}
      </button>
    </div>
  );
}

export default UserCard;