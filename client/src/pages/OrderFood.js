import './OrderFood.css';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FOOD_MENU = {
  en: [
    'Biryani',
    'Noodles',
    'Momo',
    'Moglai Paratha',
    'Rumali Roti',
    'Chicken Curry',
    'Paneer Masala',
    'Egg Roll',
    'Fish Fry',
  ],
  bn: [
    'বিরিয়ানি',
    'নুডলস',
    'মোমো',
    'মোগলাই পরোটা',
    'রুমালি রুটি',
    'চিকেন কারি',
    'পনির মাসালা',
    'ডিম রোল',
    'ফিশ ফ্রাই',
  ]
};

function OrderFood({ language = 'en' }) {
  const navigate = useNavigate();
  const [items, setItems] = useState([
    { food: FOOD_MENU[language][0], quantity: 1 }
  ]);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [postcode, setPostcode] = useState('');
  const [village, setVillage] = useState('');
  const [landmark, setLandmark] = useState('');

  React.useEffect(() => {
    // Update dropdowns if language changes
    setItems(items => items.map(item => ({ ...item, food: FOOD_MENU[language][0] })));
  }, [language]);

  const handleItemChange = (idx, field, value) => {
    setItems(items => items.map((item, i) => i === idx ? { ...item, [field]: value } : item));
  };

  const addItem = () => {
    setItems(items => [...items, { food: FOOD_MENU[language][0], quantity: 1 }]);
  };

  const removeItem = idx => {
    setItems(items => items.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const order = {
      items,
      customerName,
      phone,
      email,
      postcode,
      village,
      landmark
    };
    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
      });
      if (res.ok) {
        alert(language === 'bn' ? '\u0985\u09b0\u09cd\u09a1\u09be\u09b0 \u09b8\u09ab\u09b2\u09ad\u09be\u09ac\u09c7 \u099c\u09ae\u09be \u09b9\u09af\u09bc\u09c7\u099b\u09c7!' : 'Order placed successfully!');
        setItems([{ food: FOOD_MENU[language][0], quantity: 1 }]);
        setCustomerName('');
        setPhone('');
        setEmail('');
        setPostcode('');
        setVillage('');
        setLandmark('');
      } else {
        alert(language === 'bn' ? '\u0985\u09b0\u09cd\u09a1\u09be\u09b0 \u099c\u09AE\u09be \u09a6\u09bf\u09a4\u09c7 \u09b8\u09ae\u09b8\u09cd\u09a4\u09c7 \u09b9\u09af\u09bc\u099b\u09c7\u0964' : 'Failed to place order.');
      }
    } catch {
      alert(language === 'bn' ? 'সার্ভার সংযোগে সমস্যা হয়েছে।' : 'Server error.');
    }
  };

  const t = {
    en: {
      title: 'Order Food',
      food: 'Food Item',
      quantity: 'Quantity',
      add: 'Add Item',
      remove: 'Remove',
      name: 'Name',
      phone: 'Phone Number',
      email: 'Email (optional)',
      postcode: 'Postcode',
      village: 'Village Name',
      landmark: 'Landmark',
      address: 'Delivery Address',
      order: 'Order',
    },
    bn: {
      title: 'খাবার অর্ডার করুন',
      food: 'খাবারের নাম',
      quantity: 'পরিমাণ',
      add: 'আরও যোগ করুন',
      remove: 'মুছে ফেলুন',
      name: 'নাম',
      phone: 'ফোন নম্বর',
      email: 'ইমেইল (ঐচ্ছিক)',
      postcode: 'পোস্টকোড',
      village: 'গ্রামের নাম',
      landmark: 'ল্যান্ডমার্ক',
      address: 'ডেলিভারি ঠিকানা',
      order: 'অর্ডার করুন',
    }
  };
  const l = t[language] || t.en;
  return (
    <div className="order-bg">
      <button onClick={() => navigate(-1)} style={{margin:'1rem 0',padding:'0.5rem 1.2rem',background:'#eee',color:'#b22222',border:'none',borderRadius:6,fontWeight:'bold',fontSize:'1rem',cursor:'pointer',boxShadow:'0 1px 4px rgba(0,0,0,0.07)'}}>← Back</button>
      <form onSubmit={handleSubmit} className="order-form">
        <h2>{l.title}</h2>
        {items.map((item, idx) => (
          <div className="order-row" key={idx} style={{alignItems:'center'}}>
            <label style={{width:'40%'}}>
              <span style={{fontWeight:'bold'}}>{l.food}</span><br/>
              <select value={item.food} onChange={e => handleItemChange(idx, 'food', e.target.value)} style={{width:'100%',padding:'0.7rem',borderRadius:'6px',border:'1px solid #ccc',fontSize:'1rem'}}>
                {FOOD_MENU[language].map(foodName => <option key={foodName} value={foodName}>{foodName}</option>)}
              </select>
            </label>
            <label style={{width:'30%',textAlign:'center'}}>
              <span style={{fontWeight:'bold'}}>{l.quantity}</span><br/>
              <div style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
                <button type="button" style={{padding:'0.3rem 0.7rem',fontSize:'1.2rem',border:'none',background:'#eee',borderRadius:'6px',marginRight:'0.5rem',cursor:'pointer'}} onClick={()=>handleItemChange(idx, 'quantity', Math.max(1, item.quantity-1))}>-</button>
                <input type="number" value={item.quantity} onChange={e => handleItemChange(idx, 'quantity', Number(e.target.value))} min={1} required style={{width:'3rem',textAlign:'center',fontSize:'1.1rem',borderRadius:'6px',border:'1px solid #ccc'}} />
                <button type="button" style={{padding:'0.3rem 0.7rem',fontSize:'1.2rem',border:'none',background:'#eee',borderRadius:'6px',marginLeft:'0.5rem',cursor:'pointer'}} onClick={()=>handleItemChange(idx, 'quantity', item.quantity+1)}>+</button>
              </div>
            </label>
            {items.length > 1 && (
              <button type="button" style={{marginLeft:'1rem',background:'#ffdddd',color:'#b22222',border:'none',borderRadius:'6px',padding:'0.5rem 1rem',fontWeight:'bold',cursor:'pointer'}} onClick={()=>removeItem(idx)}>{l.remove}</button>
            )}
          </div>
        ))}
        <div style={{width:'100%',textAlign:'right',marginBottom:'1rem'}}>
          <button type="button" style={{background:'#0077b6',color:'#fff',border:'none',borderRadius:'6px',padding:'0.5rem 1.2rem',fontWeight:'bold',fontSize:'1rem',cursor:'pointer'}} onClick={addItem}>{l.add}</button>
        </div>
        <div className="order-row">
          <input type="text" value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder={l.name} required />
          <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder={l.phone} required pattern="[0-9]{10}" />
        </div>
        <div className="order-row">
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={l.email} />
        </div>
        <div className="order-row" style={{flexDirection:'column',alignItems:'flex-start',background:'#f9f9f9',borderRadius:'8px',padding:'1rem',marginBottom:'1.2rem',boxShadow:'0 2px 8px #eee'}}>
          <span style={{fontWeight:'bold',marginBottom:'0.7rem',fontSize:'1.08rem'}}>{l.address}</span>
          <div style={{display:'flex',gap:'1rem',width:'100%'}}>
            <input type="text" value={postcode} onChange={e => setPostcode(e.target.value)} placeholder={l.postcode} required style={{width:'30%'}} />
            <input type="text" value={village} onChange={e => setVillage(e.target.value)} placeholder={l.village} required style={{width:'35%'}} />
            <input type="text" value={landmark} onChange={e => setLandmark(e.target.value)} placeholder={l.landmark} required style={{width:'35%'}} />
          </div>
        </div>
        <button type="submit" className="order-btn">{l.order}</button>
      </form>
    </div>
  );
}

export default OrderFood;
