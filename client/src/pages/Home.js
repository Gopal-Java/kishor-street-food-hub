import React from 'react';
import './Home.css';

function Home({ language }) {
  const l = language === 'bn' ? {
    title: 'কিশোর রেস্টুরেন্ট',
    subtitle: 'বাঙালি খাবারের স্বাদ, এখন আপনার কাছে',
    address: 'ঠিকানা',
    phone: 'ফোন',
    hours: 'সময়',
    everyday: 'প্রতিদিন সকাল ১০টা - রাত ১০টা',
    book: 'টেবিল বুক করুন',
    order: 'অনলাইনে অর্ডার করুন',
    menu: 'মেনু দেখুন',
  } : {
    title: 'Kishore Restaurant',
    subtitle: 'Taste of Bengal — Now Just a Click Away!',
    address: 'Address',
    phone: 'Phone',
    hours: 'Hours',
    everyday: 'Everyday 10am - 10pm',
    book: 'Book a Table',
    order: 'Order Online',
    menu: 'View Menu',
  };

  return (
    <div className="home-container">
      <div className="home-overlay" />
      <div className="home-header">
        <h1 className="home-title-top animated-slideup">{l.title}</h1>
        <div className="home-title-underline" />
        <h2 className="home-tagline">Biryani • Noodles • Momo • Moglai Paratha • Rumali Roti</h2>
        <p className="home-subtitle">{l.subtitle}</p>
      </div>
      <img
        src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1920&q=80"
        alt="Bengali Street Food - Briyani, Noodles, Momo, Moglai Paratha, Rumali Roti"
        className="home-image animated-fadein"
        style={{ filter: 'brightness(0.92)' }}
      />
      <div className="home-info animated-fadein glass-card" style={{ animationDelay: '0.4s', margin: '2rem auto', maxWidth: '420px', background: 'linear-gradient(135deg, #fffbe6 0%, #ffe4b5 100%)', borderRadius: '1.2rem', boxShadow: '0 4px 24px #b8860b33', padding: '1.5rem 2rem', border: '1px solid #b8860b' }}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.7rem' }}>
          <tbody>
            <tr style={{ background: '#fff8e1', borderRadius: '0.7rem', boxShadow: '0 2px 8px #b8860b22' }}>
              <td style={{ fontSize: '1.08rem', fontWeight: 500, color: '#b8860b', verticalAlign: 'middle', borderRadius: '0.7rem 0 0 0.7rem', padding: '0.7rem 0.5rem' }}><span className="home-icon" role="img" aria-label="location">📍</span></td>
              <td style={{ fontSize: '1.08rem', color: '#2c2c2c', verticalAlign: 'middle', borderRadius: '0 0.7rem 0.7rem 0', padding: '0.7rem 0.5rem' }}>Vill: Nasaratpur Rail Bazar, Samudragarh</td>
            </tr>
            <tr style={{ background: '#ffe4b5', borderRadius: '0.7rem', boxShadow: '0 2px 8px #b8860b22' }}>
              <td style={{ fontSize: '1.08rem', fontWeight: 500, color: '#b8860b', verticalAlign: 'middle', borderRadius: '0.7rem 0 0 0.7rem', padding: '0.7rem 0.5rem' }}><span className="home-icon" role="img" aria-label="phone">📞</span></td>
              <td style={{ fontSize: '1.08rem', color: '#2c2c2c', verticalAlign: 'middle', borderRadius: '0 0.7rem 0.7rem 0', padding: '0.7rem 0.5rem' }}>09641299815</td>
            </tr>
            <tr style={{ background: '#fffbe6', borderRadius: '0.7rem', boxShadow: '0 2px 8px #b8860b22' }}>
              <td style={{ fontSize: '1.08rem', fontWeight: 500, color: '#b8860b', verticalAlign: 'middle', borderRadius: '0.7rem 0 0 0.7rem', padding: '0.7rem 0.5rem' }}><span className="home-icon" role="img" aria-label="hours">⏰</span></td>
              <td style={{ fontSize: '1.08rem', color: '#2c2c2c', verticalAlign: 'middle', borderRadius: '0 0.7rem 0.7rem 0', padding: '0.7rem 0.5rem' }}>Open Daily | 10:00 AM – 10:00 PM</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="home-links" style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
        <a href="/book" className="home-link highlight-link" style={{ fontWeight: 600, fontSize: '1.05rem', background: '#b8860b', color: '#fff', borderRadius: '0.7rem', padding: '0.7rem 1.5rem', boxShadow: '0 2px 8px #b8860b44', textDecoration: 'none', transition: 'background 0.2s' }}>{l.book}</a>
        <a href="/order" className="home-link highlight-link" style={{ fontWeight: 600, fontSize: '1.05rem', background: '#2c2c2c', color: '#fff', borderRadius: '0.7rem', padding: '0.7rem 1.5rem', boxShadow: '0 2px 8px #2c2c2c44', textDecoration: 'none', transition: 'background 0.2s' }}>{l.order}</a>
        <a href="/menu" className="home-link highlight-link" style={{ fontWeight: 600, fontSize: '1.05rem', background: '#fff', color: '#b8860b', border: '2px solid #b8860b', borderRadius: '0.7rem', padding: '0.7rem 1.5rem', boxShadow: '0 2px 8px #b8860b22', textDecoration: 'none', transition: 'background 0.2s' }}>{l.menu}</a>
      </div>
    </div>
  );
}

export default Home;
