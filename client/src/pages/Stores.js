import React, { useState, useEffect } from 'react';
import { FiShoppingBag, FiPlus, FiEdit, FiTrash2, FiX } from 'react-icons/fi';
import axios from 'axios';
import './Stores.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Stores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingStore, setEditingStore] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'intermediate',
    location: '',
    description: ''
  });

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/stores`);
      setStores(response.data);
      
      // Update sidebar count
      document.getElementById('stores-count').textContent = response.data.length;
    } catch (error) {
      console.error('Error fetching stores:', error);
      alert('Failed to fetch stores. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        display_name: formData.name,
        store_type: formData.type,
        location_type: formData.location || null,
        description: formData.description || null
      };
      
      if (editingStore) {
        await axios.put(`${API_URL}/stores/${editingStore.id}`, submitData);
      } else {
        await axios.post(`${API_URL}/stores`, submitData);
      }
      setShowModal(false);
      resetForm();
      fetchStores();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to save store');
    }
  };

  const handleEdit = (store) => {
    setEditingStore(store);
    setFormData({
      name: store.display_name || '',
      type: store.store_type || 'intermediate',
      location: store.location_type || '',
      description: store.description || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this store?')) return;
    
    try {
      await axios.delete(`${API_URL}/stores/${id}`);
      fetchStores();
    } catch (error) {
      alert('Failed to delete store');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'intermediate',
      location: '',
      description: ''
    });
    setEditingStore(null);
  };

  if (loading) {
    return <div className="loading">Loading stores...</div>;
  }

  return (
    <div className="stores-page">
      <div className="page-header">
        <h1 className="page-title">
          <FiShoppingBag className="page-icon" />
          Stores
        </h1>
        <button className="btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
          <FiPlus /> Add New Store
        </button>
      </div>

      {stores.length === 0 ? (
        <div className="empty-state">
          <FiShoppingBag className="empty-icon" />
          <h3>No stores yet</h3>
          <p>Create your first store to get started</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="stores-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Store Name</th>
                <th>Store Type</th>
                <th>Location Type</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {stores.map(store => (
                <tr key={store.id}>
                  <td>{store.id}</td>
                  <td>{store.display_name || 'Unnamed Store'}</td>
                  <td>
                    {store.store_type && (
                      <span className={`store-type ${store.store_type}`}>
                        {store.store_type}
                      </span>
                    )}
                  </td>
                  <td>{store.location_type || '-'}</td>
                  <td>{store.description || '-'}</td>
                  <td>
                    <span className={store.is_active ? 'status-active' : 'status-inactive'}>
                      {store.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button className="btn-edit-small" onClick={() => handleEdit(store)} title="Edit">
                        <FiEdit />
                      </button>
                      <button className="btn-delete-small" onClick={() => handleDelete(store.id)} title="Delete">
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => { setShowModal(false); resetForm(); }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingStore ? 'Edit Store' : 'Add New Store'}</h2>
              <button className="modal-close" onClick={() => { setShowModal(false); resetForm(); }}>
                <FiX />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Store Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Store Type *</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  required
                >
                  <option value="starting">Starting Store</option>
                  <option value="intermediate">Intermediate Store</option>
                  <option value="final">Final Product Store</option>
                </select>
              </div>
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
                />
              </div>
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => { setShowModal(false); resetForm(); }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingStore ? 'Update' : 'Create'} Store
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stores;

