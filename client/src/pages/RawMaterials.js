import React, { useState, useEffect, useRef } from 'react';
import { FiPackage, FiPlus, FiEdit, FiTrash2, FiX, FiUpload, FiFile } from 'react-icons/fi';
import axios from 'axios';
import './RawMaterials.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const RawMaterials = () => {
  const [rawMaterials, setRawMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [editingRM, setEditingRM] = useState(null);
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    month: '',
    product_code: '',
    category: '',
    items_name: '',
    unit: 'pcs',
    opening_qty: 0,
    opening_value: 0,
    received_qty: 0,
    received_value: 0,
    issued_qty: 0,
    issued_value: 0,
    closing_qty: 0,
    closing_value: 0,
    rate: 0
  });

  useEffect(() => {
    fetchRawMaterials();
  }, []);

  const fetchRawMaterials = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/rawmaterials`);
      console.log('Fetched raw materials:', response.data.length, 'items');
      if (response.data.length > 0) {
        console.log('Sample item:', response.data[0]);
      }
      setRawMaterials(response.data);
      
      // Update sidebar count
      document.getElementById('rms-count').textContent = response.data.length;
    } catch (error) {
      console.error('Error fetching raw materials:', error);
      alert('Failed to fetch raw materials. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Convert string values to numbers where needed
      const submitData = {
        ...formData,
        opening_qty: parseFloat(formData.opening_qty) || 0,
        opening_value: parseFloat(formData.opening_value) || 0,
        received_qty: parseFloat(formData.received_qty) || 0,
        received_value: parseFloat(formData.received_value) || 0,
        issued_qty: parseFloat(formData.issued_qty) || 0,
        issued_value: parseFloat(formData.issued_value) || 0,
        closing_qty: parseFloat(formData.closing_qty) || 0,
        closing_value: parseFloat(formData.closing_value) || 0,
        rate: parseFloat(formData.rate) || 0
      };
      
      // Include sl_no only when editing (it's auto-generated on create)
      if (editingRM) {
        submitData.sl_no = editingRM.sl_no || null;
      }
      
      if (editingRM) {
        await axios.put(`${API_URL}/rawmaterials/${editingRM.id}`, submitData);
      } else {
        await axios.post(`${API_URL}/rawmaterials`, submitData);
      }
      setShowModal(false);
      resetForm();
      fetchRawMaterials();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to save raw material');
    }
  };

  const handleEdit = (rm) => {
    setEditingRM(rm);
    setFormData({
      month: rm.month || '',
      product_code: rm.product_code || '',
      category: rm.category || '',
      items_name: rm.items_name || '',
      unit: rm.unit || 'pcs',
      opening_qty: rm.opening_qty || 0,
      opening_value: rm.opening_value || 0,
      received_qty: rm.received_qty || 0,
      received_value: rm.received_value || 0,
      issued_qty: rm.issued_qty || 0,
      issued_value: rm.issued_value || 0,
      closing_qty: rm.closing_qty || 0,
      closing_value: rm.closing_value || 0,
      rate: rm.rate || 0
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this raw material?')) return;
    
    try {
      await axios.delete(`${API_URL}/rawmaterials/${id}`);
      fetchRawMaterials();
    } catch (error) {
      alert('Failed to delete raw material');
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      alert('Please upload an Excel file (.xlsx or .xls)');
      return;
    }

    const uploadData = new FormData();
    uploadData.append('file', file);

    try {
      setUploading(true);
      setUploadResult(null);
      const response = await axios.post(`${API_URL}/rawmaterials/upload`, uploadData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setUploadResult(response.data);
      fetchRawMaterials();
      setTimeout(() => {
        setShowUploadModal(false);
        setUploadResult(null);
      }, 3000);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const resetForm = () => {
    // Get current month-year format (e.g., Jan-2025)
    const now = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = `${months[now.getMonth()]}-${now.getFullYear()}`;
    
    setFormData({
      month: currentMonth,
      product_code: '',
      category: '',
      items_name: '',
      unit: 'pcs',
      opening_qty: 0,
      opening_value: 0,
      received_qty: 0,
      received_value: 0,
      issued_qty: 0,
      issued_value: 0,
      closing_qty: 0,
      closing_value: 0,
      rate: 0
    });
    setEditingRM(null);
  };

  if (loading) {
    return <div className="loading">Loading raw materials...</div>;
  }

  return (
    <div className="rawmaterials-page">
      <div className="page-header">
        <h1 className="page-title">
          <FiPackage className="page-icon" />
          Raw Materials
        </h1>
        <div className="header-actions">
          <button 
            className="btn-secondary" 
            onClick={() => setShowUploadModal(true)}
            style={{ marginRight: '12px' }}
          >
            <FiUpload /> Upload Excel
          </button>
          <button className="btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
            <FiPlus /> Add New Raw Material
          </button>
        </div>
      </div>

      {rawMaterials.length === 0 ? (
        <div className="empty-state">
          <FiPackage className="empty-icon" />
          <h3>No raw materials yet</h3>
          <p>Create your first raw material or upload an Excel file to get started</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="rm-table">
            <thead>
              <tr>
                <th>SL #</th>
                <th>Month</th>
                <th>Product Code</th>
                <th>Category</th>
                <th>Items Name</th>
                <th>Unit</th>
                <th>Opening Qty</th>
                <th>Opening Value</th>
                <th>Received Qty</th>
                <th>Received Value</th>
                <th>Issued Qty</th>
                <th>Issued Value</th>
                <th>Closing Qty</th>
                <th>Closing Value</th>
                <th>Rate</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rawMaterials.map(rm => (
                <tr key={rm.id}>
                  <td>{rm.sl_no || '-'}</td>
                  <td>{rm.month || '-'}</td>
                  <td>{rm.product_code || '-'}</td>
                  <td>{rm.category || '-'}</td>
                  <td>{rm.items_name || '-'}</td>
                  <td>{rm.unit || '-'}</td>
                  <td>{rm.opening_qty != null && rm.opening_qty !== '' ? parseFloat(String(rm.opening_qty)).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 }) : '0.000'}</td>
                  <td>৳{rm.opening_value != null && rm.opening_value !== '' ? parseFloat(String(rm.opening_value)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}</td>
                  <td>{rm.received_qty != null && rm.received_qty !== '' ? parseFloat(String(rm.received_qty)).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 }) : '0.000'}</td>
                  <td>৳{rm.received_value != null && rm.received_value !== '' ? parseFloat(String(rm.received_value)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}</td>
                  <td>{rm.issued_qty != null && rm.issued_qty !== '' ? parseFloat(String(rm.issued_qty)).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 }) : '0.000'}</td>
                  <td>৳{rm.issued_value != null && rm.issued_value !== '' ? parseFloat(String(rm.issued_value)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}</td>
                  <td>{rm.closing_qty != null && rm.closing_qty !== '' ? parseFloat(String(rm.closing_qty)).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 }) : '0.000'}</td>
                  <td>৳{rm.closing_value != null && rm.closing_value !== '' ? parseFloat(String(rm.closing_value)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}</td>
                  <td>৳{rm.rate != null && rm.rate !== '' ? parseFloat(String(rm.rate)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}</td>
                  <td>
                    <div className="table-actions">
                      <button className="btn-edit-small" onClick={() => handleEdit(rm)} title="Edit">
                        <FiEdit />
                      </button>
                      <button className="btn-delete-small" onClick={() => handleDelete(rm.id)} title="Delete">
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
              <h2>{editingRM ? 'Edit Raw Material' : 'Add New Raw Material'}</h2>
              <button className="modal-close" onClick={() => { setShowModal(false); resetForm(); }}>
                <FiX />
              </button>
            </div>
            <form onSubmit={handleSubmit} style={{ maxHeight: '70vh', overflowY: 'auto' }}>
              <div className="form-row">
                <div className="form-group">
                  <label>Month *</label>
                  <select
                    value={formData.month}
                    onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                    required
                  >
                    <option value="">Select Month</option>
                    {(() => {
                      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                      const currentYear = new Date().getFullYear();
                      const options = [];
                      // Generate options for current year and next 2 years
                      for (let year = currentYear; year <= currentYear + 2; year++) {
                        months.forEach(month => {
                          options.push(`${month}-${year}`);
                        });
                      }
                      return options.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ));
                    })()}
                  </select>
                  <small style={{ color: '#64748b', fontSize: '12px', display: 'block', marginTop: '4px' }}>
                    Serial number will be auto-generated
                  </small>
                </div>
                {editingRM ? (
                  <div className="form-group">
                    <label>SL # (Auto-generated)</label>
                    <input
                      type="number"
                      value={editingRM.sl_no || ''}
                      disabled
                      style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
                    />
                  </div>
                ) : (
                  <div className="form-group">
                    <label>Product Code *</label>
                    <input
                      type="text"
                      value={formData.product_code}
                      onChange={(e) => setFormData({ ...formData, product_code: e.target.value })}
                      required
                    />
                  </div>
                )}
              </div>
              {editingRM && (
                <div className="form-row">
                  <div className="form-group">
                    <label>Product Code *</label>
                    <input
                      type="text"
                      value={formData.product_code}
                      onChange={(e) => setFormData({ ...formData, product_code: e.target.value })}
                      required
                    />
                  </div>
                </div>
              )}
              <div className="form-row">
                <div className="form-group">
                  <label>Items Name *</label>
                  <input
                    type="text"
                    value={formData.items_name}
                    onChange={(e) => setFormData({ ...formData, items_name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Unit</label>
                  <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  >
                    <option value="pcs">Pieces</option>
                    <option value="kg">Kilograms</option>
                    <option value="m">Meters</option>
                    <option value="l">Liters</option>
                    <option value="mt">Metric Tons</option>
                    <option value="set">Sets</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Rate (Tk) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.rate}
                    onChange={(e) => setFormData({ ...formData, rate: parseFloat(e.target.value) || 0 })}
                    required
                  />
                </div>
              </div>
              
              <div style={{ borderTop: '1px solid #e0e0e0', paddingTop: '15px', marginTop: '15px' }}>
                <h3 style={{ fontSize: '16px', marginBottom: '15px', color: '#1976d2' }}>Opening Balance</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Opening Qty</label>
                    <input
                      type="number"
                      step="0.001"
                      value={formData.opening_qty}
                      onChange={(e) => setFormData({ ...formData, opening_qty: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Opening Value (Tk)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.opening_value}
                      onChange={(e) => setFormData({ ...formData, opening_value: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #e0e0e0', paddingTop: '15px', marginTop: '15px' }}>
                <h3 style={{ fontSize: '16px', marginBottom: '15px', color: '#1976d2' }}>Received</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Received Qty</label>
                    <input
                      type="number"
                      step="0.001"
                      value={formData.received_qty}
                      onChange={(e) => setFormData({ ...formData, received_qty: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Received Value (Tk)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.received_value}
                      onChange={(e) => setFormData({ ...formData, received_value: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #e0e0e0', paddingTop: '15px', marginTop: '15px' }}>
                <h3 style={{ fontSize: '16px', marginBottom: '15px', color: '#1976d2' }}>Issued</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Issued Qty</label>
                    <input
                      type="number"
                      step="0.001"
                      value={formData.issued_qty}
                      onChange={(e) => setFormData({ ...formData, issued_qty: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Issued Value (Tk)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.issued_value}
                      onChange={(e) => setFormData({ ...formData, issued_value: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #e0e0e0', paddingTop: '15px', marginTop: '15px' }}>
                <h3 style={{ fontSize: '16px', marginBottom: '15px', color: '#1976d2' }}>Closing Balance</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Closing Qty</label>
                    <input
                      type="number"
                      step="0.001"
                      value={formData.closing_qty}
                      onChange={(e) => setFormData({ ...formData, closing_qty: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Closing Value (Tk)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.closing_value}
                      onChange={(e) => setFormData({ ...formData, closing_value: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                </div>
              </div>

              <div className="form-actions" style={{ marginTop: '20px', borderTop: '1px solid #e0e0e0', paddingTop: '15px' }}>
                <button type="button" className="btn-secondary" onClick={() => { setShowModal(false); resetForm(); }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingRM ? 'Update' : 'Create'} Raw Material
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showUploadModal && (
        <div className="modal-overlay" onClick={() => { setShowUploadModal(false); setUploadResult(null); }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                <FiUpload className="page-icon" style={{ marginRight: '10px', display: 'inline' }} />
                Upload Raw Materials from Excel
              </h2>
              <button className="modal-close" onClick={() => { setShowUploadModal(false); setUploadResult(null); }}>
                <FiX />
              </button>
            </div>
            <div style={{ padding: '25px' }}>
              <div className="upload-instructions">
                <p><strong>Instructions:</strong></p>
                <ul>
                  <li>Upload an Excel file (.xlsx or .xls)</li>
                  <li>Required columns: <code>name</code> (or <code>Name</code>), <code>code</code> (or <code>Code</code>)</li>
                  <li>Optional columns: <code>category</code>, <code>description</code>, <code>unit</code></li>
                  <li>Duplicate raw materials (same code) will be skipped</li>
                </ul>
              </div>
              
              <div className="file-upload-area">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".xlsx,.xls"
                  style={{ display: 'none' }}
                />
                <button
                  className="btn-primary"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  style={{ width: '100%', marginTop: '20px' }}
                >
                  <FiFile /> {uploading ? 'Uploading...' : 'Choose Excel File'}
                </button>
              </div>

              {uploadResult && (
                <div className={`upload-result ${uploadResult.added > 0 ? 'success' : 'info'}`}>
                  <h4>Upload Complete!</h4>
                  <p><strong>Month:</strong> {uploadResult.month}</p>
                  <p><strong>Added:</strong> {uploadResult.added} raw materials</p>
                  <p><strong>Skipped:</strong> {uploadResult.skipped} raw materials</p>
                  {uploadResult.skippedReasons && (
                    <div style={{ marginTop: '10px', fontSize: '13px' }}>
                      <p><strong>Skipped reasons:</strong></p>
                      <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
                        <li>Missing fields: {uploadResult.skippedReasons.missingFields}</li>
                        <li>Duplicates: {uploadResult.skippedReasons.duplicates}</li>
                        <li>Errors: {uploadResult.skippedReasons.errors}</li>
                      </ul>
                    </div>
                  )}
                  {uploadResult.errors && uploadResult.errors.length > 0 && (
                    <details style={{ marginTop: '10px', fontSize: '12px' }}>
                      <summary style={{ cursor: 'pointer', fontWeight: '600' }}>View Error Details ({uploadResult.errors.length})</summary>
                      <div style={{ marginTop: '10px', maxHeight: '200px', overflowY: 'auto', background: '#fff', padding: '10px', borderRadius: '4px' }}>
                        {uploadResult.errors.map((err, idx) => (
                          <div key={idx} style={{ marginBottom: '8px', paddingBottom: '8px', borderBottom: '1px solid #e2e8f0' }}>
                            <strong>Row {err.row}:</strong> {err.error}
                            {err.product_code && <div>Product Code: {err.product_code}</div>}
                            {err.items_name && <div>Items Name: {err.items_name}</div>}
                          </div>
                        ))}
                      </div>
                    </details>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RawMaterials;

