import React from 'react';
import UserCard from './UserCard';

const UserList = ({ users, favorites, onToggleFavorite }) => {
  return (
    <div style={{ padding: '10px' }}>
      {users.map(user => (
        <UserCard
          key={user.id}
          user={user}
          isFavorite={favorites.some(f => f.id === user.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default UserList;