import React from 'react';

function SearchBar({ value, onChange }) {
  return (
    <input
      className="search-input"
      type="search"
      placeholder="Search plants, seeds, oils..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

export default SearchBar;
