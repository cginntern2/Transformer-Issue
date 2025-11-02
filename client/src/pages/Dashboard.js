import React, { useState, useEffect } from 'react';
import { FiDatabase, FiPackage, FiCheckCircle } from 'react-icons/fi';
import axios from 'axios';
import './Dashboard.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    stores: 0,
    rawMaterials: 0
  });
  const [healthStatus, setHealthStatus] = useState({
    backend: false,
    database: false
  });

  useEffect(() => {
    fetchStats();
    checkHealth();
  }, []);

  const fetchStats = async () => {
    try {
      const [storesRes, rmsRes] = await Promise.all([
        axios.get(`${API_URL}/stores`),
        axios.get(`${API_URL}/rawmaterials`)
      ]);

      setStats({
        stores: storesRes.data.length,
        rawMaterials: rmsRes.data.length
      });

      // Update sidebar counts
      document.getElementById('stores-count').textContent = storesRes.data.length;
      document.getElementById('rms-count').textContent = rmsRes.data.length;
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const checkHealth = async () => {
    try {
      const res = await axios.get(`${API_URL}/health`);
      setHealthStatus({
        backend: res.data.status === 'Backend Connected',
        database: res.data.database === 'Connected'
      });
    } catch (error) {
      setHealthStatus({
        backend: false,
        database: false
      });
    }
  };

  return (
    <div className="dashboard">
      <h1 className="page-title">Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card stores">
          <div className="stat-icon stores-icon">
            <FiDatabase />
          </div>
          <div className="stat-content">
            <h3 className="stat-label">Stores</h3>
            <p className="stat-value">{stats.stores}</p>
          </div>
        </div>

        <div className="stat-card rawmaterials">
          <div className="stat-icon rawmaterials-icon">
            <FiPackage />
          </div>
          <div className="stat-content">
            <h3 className="stat-label">Raw Materials</h3>
            <p className="stat-value">{stats.rawMaterials}</p>
          </div>
        </div>

      </div>

      <div className="dashboard-sections">
        <div className="dashboard-section">
          <h2 className="section-title">
            <FiPackage className="section-icon" />
            System Overview
          </h2>
          <div className="section-content">
            <p className="empty-state">
              Track transformer raw materials across different stores
            </p>
          </div>
        </div>

        <div className="dashboard-section">
          <h2 className="section-title">
            <FiCheckCircle className="section-icon" />
            System Status
          </h2>
          <div className="status-cards">
            <div className={`status-card ${healthStatus.backend ? 'success' : 'error'}`}>
              <FiCheckCircle className="status-icon" />
              <div className="status-content">
                <h3>Backend Connected</h3>
                <p>{healthStatus.backend ? 'API server is responding correctly' : 'Unable to connect to backend'}</p>
              </div>
            </div>
            
            <div className={`status-card ${healthStatus.database ? 'success' : 'error'}`}>
              <FiCheckCircle className="status-icon" />
              <div className="status-content">
                <h3>Database Connected</h3>
                <p>
                  {healthStatus.database 
                    ? `Connected to database with ${stats.stores} stores, ${stats.rawMaterials} raw materials`
                    : 'Unable to connect to database'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

