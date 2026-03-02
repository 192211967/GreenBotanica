import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProduct } from '../services/api';
import { useCart } from '../context/CartContext';

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const { addItem } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProduct(id);
        setProduct(data.product);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAdd = async () => {
    try {
      await addItem(product.id, quantity);
      alert('Item added to cart');
    } catch (err) {
      alert(err.message);
    }
  };

  if (error) return <p className="container error-text">{error}</p>;
  if (!product) return <p className="container muted-block">Loading product...</p>;

  return (
    <section className="container page-section detail-layout">
      <img
        className="detail-image"
        src={product.image || 'https://images.unsplash.com/photo-1463320898484-cdee8141c787?w=900'}
        alt={product.name}
      />
      <div className="section-card product-detail-card">
        <span className="badge">{product.category}</span>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p>
          <strong>Price:</strong> Rs. {Number(product.price).toFixed(2)}
        </p>
        <p>
          <strong>Stock:</strong> {product.stock}
        </p>
        <div className="inline-actions">
          <input
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
          <button className="btn btn-primary" onClick={handleAdd}>
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
