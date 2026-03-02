import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="container page-section">
      <div className="hero">
        <p className="hero-kicker">Natural Living Store</p>
        <h1>Grow Better, Live Greener</h1>
        <p>
          Shop eco-friendly plants, seeds, essential oils, fertilizers, and gardening tools from Green Botanica.
        </p>
        <div className="hero-actions">
          <Link to="/products" className="btn btn-primary">
            Explore Products
          </Link>
          <Link to="/register" className="btn btn-secondary">
            Join Green Circle
          </Link>
        </div>
        <div className="hero-stats">
          <article>
            <strong>500+</strong>
            <span>Plant Products</span>
          </article>
          <article>
            <strong>100%</strong>
            <span>Eco Packaging</span>
          </article>
          <article>
            <strong>24/7</strong>
            <span>Order Support</span>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Home;
