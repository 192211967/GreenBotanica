import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Checkout() {
  const { items, totalAmount, checkout } = useCart();
  const [placing, setPlacing] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      const data = await checkout();
      navigate(`/order-success?orderId=${data.order_id}`);
    } catch (err) {
      alert(err.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <section className="container page-section">
      <h2>Checkout</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="checkout-shell">
          <div className="section-card">
            <p>Items in order: {items.length}</p>
            <p>
              <strong>Total Amount: Rs. {Number(totalAmount).toFixed(2)}</strong>
            </p>
          </div>
          <button className="btn btn-primary" disabled={placing} onClick={handlePlaceOrder}>
            {placing ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      )}
    </section>
  );
}

export default Checkout;
