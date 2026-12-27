import './OrderFood.css';
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api';

const WHATSAPP_NUMBER = process.env.REACT_APP_WHATSAPP_NUMBER || '919641299815';

function OrderFood({ language = 'en' }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [menu, setMenu] = useState([]);
  const [items, setItems] = useState([{ food: '', quantity: 1 }]);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [postcode, setPostcode] = useState('');
  const [village, setVillage] = useState('');
  const [landmark, setLandmark] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api('/api/menu').then(data => {
      setMenu(data);
      const selected = location.state?.selectedItem;
      setItems([{ food: selected?.name || data[0]?.name || '', quantity: 1 }]);
    }).catch(() => setMenu([]));
  }, [location.state]);

  const handleItemChange = (idx, field, value) => {
    setItems(rows => rows.map((row, i) => i === idx ? { ...row, [field]: value } : row));
  };
  const addItem = () => setItems(rows => [...rows, { food: menu[0]?.name || '', quantity: 1 }]);
  const removeItem = idx => setItems(rows => rows.filter((_, i) => i !== idx));

  const handleSubmit = async event => {
    event.preventDefault();
    setSubmitting(true);
    const order = { items, customerName, phone, postcode, village, landmark };
    try {
      const saved = await api('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(order) });
      const total = items.reduce((sum, row) => {
        const menuItem = menu.find(item => item.name === row.food);
        return sum + (menuItem ? Number(menuItem.price) * Number(row.quantity) : 0);
      }, 0);
      const itemLines = items.map(row => `• ${row.food} × ${row.quantity}`).join('\n');
      const message = [
        'Hello Kishore Restaurant,',
        'I would like to place an order:',
        '', itemLines,
        '', `Name: ${customerName}`,
        `Phone: ${phone}`,
        `Address: ${[postcode, village, landmark].filter(Boolean).join(', ')}`,
        `Estimated menu total: ₹${total}`,
        `Order reference: ${saved.id}`,
        '', 'Please confirm availability and delivery details.'
      ].join('\n');
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      alert(language === 'bn' ? 'অর্ডার প্রস্তুত হয়েছে। WhatsApp-এ পাঠানো হচ্ছে।' : 'Order ready. Opening WhatsApp to confirm.');
    } catch (error) {
      alert(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const l = language === 'bn' ? {
    title: 'খাবার অর্ডার', subtitle: 'আপনার খাবার বেছে নিন এবং WhatsApp-এ রেস্টুরেন্টে পাঠান', back: 'পিছনে', food: 'খাবারের নাম', quantity: 'পরিমাণ', add: 'আরও যোগ করুন', remove: 'মুছে ফেলুন', name: 'নাম', phone: 'ফোন নম্বর', postcode: 'পোস্টকোড', village: 'গ্রামের নাম', landmark: 'ল্যান্ডমার্ক', address: 'ডেলিভারি ঠিকানা', order: 'WhatsApp-এ অর্ডার করুন'
  } : {
    title: 'Order Food', subtitle: 'Choose your food and send the order to the restaurant on WhatsApp', back: 'Back', food: 'Food Item', quantity: 'Quantity', add: 'Add Item', remove: 'Remove', name: 'Name', phone: 'Phone Number', postcode: 'Postcode', village: 'Village', landmark: 'Landmark', address: 'Delivery Address', order: 'Send Order on WhatsApp'
  };

  return (
    <div className="order-page">
      <button type="button" className="order-back" onClick={() => navigate(-1)}>← {l.back}</button>
      <form className="order-layout" onSubmit={handleSubmit}>
        <aside className="order-intro">
          <span>Direct restaurant order</span>
          <h1>{l.title}</h1>
          <p>{l.subtitle}</p>
          <div className="whatsapp-note"><strong>WhatsApp confirmation</strong><small>The restaurant team receives your complete order and confirms availability.</small></div>
        </aside>
        <div className="order-panel">
          <section>
            <h2>{l.food}</h2>
            {items.map((item, idx) => (
              <div className="order-item" key={idx}>
                <select aria-label={l.food} value={item.food} onChange={e => handleItemChange(idx, 'food', e.target.value)} required>
                  {menu.map(menuItem => <option key={menuItem.id} value={menuItem.name}>{menuItem.name} — ₹{menuItem.price}</option>)}
                </select>
                <div className="quantity-control">
                  <button type="button" aria-label="Decrease quantity" onClick={() => handleItemChange(idx, 'quantity', Math.max(1, item.quantity - 1))}>−</button>
                  <input aria-label={l.quantity} type="number" min="1" max="20" value={item.quantity} onChange={e => handleItemChange(idx, 'quantity', Number(e.target.value))} required />
                  <button type="button" aria-label="Increase quantity" onClick={() => handleItemChange(idx, 'quantity', Math.min(20, item.quantity + 1))}>+</button>
                </div>
                {items.length > 1 && <button type="button" className="remove-item" onClick={() => removeItem(idx)}>{l.remove}</button>}
              </div>
            ))}
            <button type="button" className="add-item" onClick={addItem}>+ {l.add}</button>
          </section>

          <section>
            <h2>{l.address}</h2>
            <div className="order-fields">
              <input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder={l.name} required />
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder={l.phone} pattern="[0-9]{10}" title="Enter 10 digits" required />
              <input value={postcode} onChange={e => setPostcode(e.target.value)} placeholder={l.postcode} required />
              <input value={village} onChange={e => setVillage(e.target.value)} placeholder={l.village} required />
              <input className="full-field" value={landmark} onChange={e => setLandmark(e.target.value)} placeholder={l.landmark} required />
            </div>
          </section>

          <button type="submit" className="whatsapp-button" disabled={submitting || !menu.length}>
            <span aria-hidden="true">◉</span> {submitting ? 'Preparing...' : l.order}
          </button>
        </div>
      </form>
    </div>
  );
}

export default OrderFood;
