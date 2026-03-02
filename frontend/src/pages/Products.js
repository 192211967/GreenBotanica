import React, { useEffect, useState } from 'react';
import CategoryFilter from '../components/CategoryFilter';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import { getProducts } from '../services/api';
import { useCart } from '../context/CartContext';

function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getProducts({
        category: category === 'All' ? '' : category,
        search,
      });
      setProducts(data.products || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category, search]);

  const handleAddToCart = async (productId) => {
    try {
      await addItem(productId, 1);
      alert('Item added to cart');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <section className="container page-section">
      <div className="section-head">
        <h2>Products</h2>
        <p>Discover handpicked products for a cleaner, greener daily life.</p>
      </div>

      <div className="section-card product-toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter selectedCategory={category} onChange={setCategory} />
      </div>

      {loading && <p className="muted-block">Loading products...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && products.length === 0 && (
        <p className="muted-block">No products found for your current search.</p>
      )}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
        ))}
      </div>
    </section>
  );
}

export default Products;
