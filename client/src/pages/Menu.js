import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import './Menu.css';

function Menu({ language = 'en' }) {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/api/menu')
      .then(setItems)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(items.map(item => item.category).filter(Boolean)))];
  const visibleItems = category === 'All' ? items : items.filter(item => item.category === category);

  return (
    <div className="menu-page">
      <header className="menu-hero">
        <button type="button" className="menu-back" onClick={() => navigate(-1)}>← {language === 'bn' ? 'পিছনে' : 'Back'}</button>
        <p>{language === 'bn' ? 'কিশোর রেস্টুরেন্ট' : 'Kishore Restaurant'}</p>
        <h1>{language === 'bn' ? 'আজকের মেনু' : 'Explore Our Menu'}</h1>
        <span>{language === 'bn' ? 'বাঙালি স্বাদের জনপ্রিয় খাবার' : 'Fresh Bengali street-food favourites'}</span>
      </header>

      <main className="menu-shell">
        {loading && <p className="menu-message">Loading menu...</p>}
        {error && <p className="menu-message menu-error">{error}</p>}
        {!loading && !error && (
          <>
            <div className="category-tabs" aria-label="Menu categories">
              {categories.map(name => (
                <button key={name} type="button" className={category === name ? 'active' : ''} onClick={() => setCategory(name)}>
                  {name}
                </button>
              ))}
            </div>
            <div className="menu-grid">
              {visibleItems.map(item => (
                <article className="menu-card" key={item.id}>
                  <div className="menu-card-image">
                    {item.image ? <img src={item.image} alt={item.name} /> : <span aria-hidden="true">🍽️</span>}
                    <small>{item.category}</small>
                  </div>
                  <div className="menu-card-body">
                    <div className="menu-card-title">
                      <h2>{language === 'bn' && item.bengaliName ? item.bengaliName : item.name}</h2>
                      <strong>₹{item.price}</strong>
                    </div>
                    <p>{item.description}</p>
                    <button type="button" onClick={() => navigate('/order', { state: { selectedItem: item } })}>
                      {language === 'bn' ? 'অর্ডার করুন' : 'Order Now'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Menu;
