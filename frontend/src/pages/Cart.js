import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const { items, totalAmount, loading, updateItem, removeItem } = useCart();

  if (loading) return <p className="container muted-block">Loading cart...</p>;

  return (
    <section className="container page-section">
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <div className="section-card empty-state">
          <p>No items in cart yet.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {items.map((item) => (
              <article key={item.product_id} className="cart-item">
                <div>
                  <h3>{item.name}</h3>
                  <p>
                    Rs. {Number(item.price).toFixed(2)} x {item.quantity} = Rs.{' '}
                    {Number(item.subtotal).toFixed(2)}
                  </p>
                </div>
                <div className="inline-actions">
                  <input
                    type="number"
                    min="1"
                    max={item.stock}
                    value={item.quantity}
                    onChange={(e) => updateItem(item.product_id, Number(e.target.value))}
                  />
                  <button className="btn btn-danger" onClick={() => removeItem(item.product_id)}>
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Total: Rs. {Number(totalAmount).toFixed(2)}</h3>
            <Link to="/checkout" className="btn btn-primary">
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
