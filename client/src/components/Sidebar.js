import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiLayout, 
  FiShoppingBag, 
  FiPackage, 
  FiDatabase
} from 'react-icons/fi';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Transformer Issue</h2>
      </div>
      
      <nav className="sidebar-nav">
        <Link 
          to="/" 
          className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
        >
          <FiLayout className="nav-icon" />
          <span>Dashboard</span>
        </Link>
        
        <Link 
          to="/stores" 
          className={`nav-item ${location.pathname === '/stores' ? 'active' : ''}`}
        >
          <FiShoppingBag className="nav-icon" />
          <span>Stores</span>
        </Link>
        
        <Link 
          to="/rawmaterials" 
          className={`nav-item ${location.pathname === '/rawmaterials' ? 'active' : ''}`}
        >
          <FiPackage className="nav-icon" />
          <span>Raw Materials</span>
        </Link>
      </nav>

      <div className="sidebar-summary">
        <div className="summary-item">
          <FiDatabase className="summary-icon" />
          <div className="summary-content">
            <span className="summary-label">STORES</span>
            <span className="summary-count" id="stores-count">0</span>
          </div>
        </div>
        
        <div className="summary-item">
          <FiPackage className="summary-icon" />
          <div className="summary-content">
            <span className="summary-label">RAW MATERIALS</span>
            <span className="summary-count" id="rms-count">0</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

