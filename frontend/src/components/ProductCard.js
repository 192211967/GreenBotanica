import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <img
        src={product.image || 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500'}
        alt={product.name}
      />
      <div className="product-info">
        <span className="badge">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description?.slice(0, 80)}...</p>
        <div className="product-meta">
          <strong>Rs. {Number(product.price).toFixed(2)}</strong>
          <span>Stock: {product.stock}</span>
        </div>
        <div className="product-actions">
          <Link className="btn btn-secondary" to={`/products/${product.id}`}>
            View
          </Link>
          <button className="btn btn-primary" onClick={() => onAddToCart(product.id)}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
