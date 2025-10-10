import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import BookTable from './pages/BookTable';
import OrderFood from './pages/OrderFood';
import AdminOrders from './pages/AdminOrders';
import OwnerDashboard from './pages/OwnerDashboard';
import Menu from './pages/Menu';

function App() {
  const [language, setLanguage] = useState('en');
  const handleLanguageChange = (e) => setLanguage(e.target.value);
  return (
    <Router>
      <div style={{display:'flex',justifyContent:'flex-end',padding:'1rem',background:'#fffbe6'}}>
        <label style={{marginRight:'0.5rem'}}>Language:</label>
        <select value={language} onChange={handleLanguageChange} style={{padding:'0.3rem'}}>
          <option value="en">English</option>
          <option value="bn">বাংলা (Bengali)</option>
        </select>
      </div>
      <Routes>
        <Route path="/" element={<Home language={language} />} />
        <Route path="/login" element={<Login language={language} />} />
        <Route path="/book" element={<BookTable language={language} />} />
        <Route path="/order" element={<OrderFood language={language} />} />
        <Route path="/admin/orders" element={<AdminOrders orders={[]} language={language} />} />
        <Route path="/owner" element={<OwnerDashboard />} />
  <Route path="/menu" element={<Menu language={language} />} />
      </Routes>
    </Router>
  );
}

export default App;
