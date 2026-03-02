import React from 'react';

function CategoryFilter({ selectedCategory, onChange }) {
  const categories = ['All', 'Plants', 'Seeds', 'Essential Oils', 'Fertilizers', 'Gardening Tools'];

  return (
    <div className="category-filter">
      {categories.map((category) => (
        <button
          key={category}
          className={`chip ${selectedCategory === category ? 'active' : ''}`}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
