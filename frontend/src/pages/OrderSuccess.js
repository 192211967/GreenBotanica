import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';

function OrderSuccess() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <section className="container page-section">
      <div className="order-success">
        <span className="success-icon">OK</span>
        <h2>Order Placed Successfully</h2>
        <p>Your order has been confirmed and is now being processed.</p>
        {orderId && (
          <p className="order-id">
            Order ID: <strong>#{orderId}</strong>
          </p>
        )}
        <div className="hero-actions">
          <Link to="/products" className="btn btn-primary">
            Continue Shopping
          </Link>
          <Link to="/" className="btn btn-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default OrderSuccess;
