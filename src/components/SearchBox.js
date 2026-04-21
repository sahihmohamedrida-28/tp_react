import React from 'react';

const SearchBox = ({ searchChange }) => {
  return (
    <div style={{ padding: '10px' }}>
      <input
        type='search'
        placeholder='Rechercher un utilisateur...'
        onChange={searchChange}
        style={{
          padding: '10px 16px',
          fontSize: '15px',
          width: '300px',
          borderRadius: '8px',
          border: '2px solid #1D9E75',
          outline: 'none'
        }}
      />
    </div>
  );
}

export default SearchBox;