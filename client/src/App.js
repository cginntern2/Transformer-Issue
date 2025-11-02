import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Stores from './pages/Stores';
import RawMaterials from './pages/RawMaterials';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/rawmaterials" element={<RawMaterials />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

