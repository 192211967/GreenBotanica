import React, { useEffect, useState } from 'react';
import {
  adminAddProduct,
  adminDeleteProduct,
  adminUpdateProduct,
  getProducts,
} from '../services/api';
import { useAuth } from '../context/AuthContext';

const initialForm = {
  id: '',
  name: '',
  description: '',
  price: '',
  category: 'Plants',
  image: '',
  stock: '',
};

function AdminDashboard() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [mode, setMode] = useState('add');
  const [message, setMessage] = useState('');

  const fetchAll = async () => {
    const data = await getProducts();
    setProducts(data.products || []);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');

    const payload = {
      ...form,
      id: Number(form.id),
      price: Number(form.price),
      stock: Number(form.stock),
    };

    try {
      if (mode === 'add') {
        await adminAddProduct(token, payload);
        setMessage('Product added');
      } else {
        await adminUpdateProduct(token, payload);
        setMessage('Product updated');
      }
      setForm(initialForm);
      setMode('add');
      await fetchAll();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const edit = (product) => {
    setMode('edit');
    setForm({
      id: String(product.id),
      name: product.name,
      description: product.description,
      price: String(product.price),
      category: product.category,
      image: product.image || '',
      stock: String(product.stock),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await adminDeleteProduct(token, { id });
      await fetchAll();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <section className="container page-section">
      <div className="section-head">
        <h2>Admin Dashboard</h2>
        <p>Manage products catalog.</p>
      </div>

      <form className="admin-form" onSubmit={submit}>
        {mode === 'edit' && (
          <>
            <label>Product ID</label>
            <input value={form.id} readOnly />
          </>
        )}

        <label>Name</label>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <label>Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />

        <label>Price</label>
        <input
          type="number"
          step="0.01"
          min="0"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />

        <label>Category</label>
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option>Plants</option>
          <option>Seeds</option>
          <option>Essential Oils</option>
          <option>Fertilizers</option>
          <option>Gardening Tools</option>
        </select>

        <label>Image URL</label>
        <input
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        <label>Stock</label>
        <input
          type="number"
          min="0"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          required
        />

        <button className="btn btn-primary" type="submit">
          {mode === 'add' ? 'Add Product' : 'Update Product'}
        </button>

        {mode === 'edit' && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setMode('add');
              setForm(initialForm);
            }}
          >
            Cancel Edit
          </button>
        )}

        {message && <p className="success-text">{message}</p>}
      </form>

      <div className="admin-table-wrap section-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>Rs. {Number(product.price).toFixed(2)}</td>
                <td>{product.stock}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => edit(product)}>
                    Edit
                  </button>
                  <button className="btn btn-danger" onClick={() => remove(product.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AdminDashboard;
