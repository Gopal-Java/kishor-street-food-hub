import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Menu.css';

const menuItems = [
  {
    name: 'Biryani',
    description: 'Aromatic rice with tender meat, spices, and potatoes, Kolkata style.',
    speciality: 'Signature Kolkata Briyani with potato',
    price: 180,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Noodles',
    description: 'Stir-fried noodles with vegetables and choice of chicken or paneer.',
    speciality: 'Chinese-Bengali fusion',
    price: 110,
    image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Momo',
    description: 'Steamed dumplings filled with juicy chicken or vegetables, served with spicy chutney.',
    speciality: 'Street style, juicy and spicy',
    price: 120,
    image: 'https://images.unsplash.com/photo-1505250461405-494bba6b1735?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Moglai Paratha',
    description: 'Crispy fried paratha stuffed with egg and minced meat, served with salad.',
    speciality: 'Classic Bengali street food',
    price: 90,
    image: 'https://images.unsplash.com/photo-1603079659218-6b2b1e6b7b2e?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Rumali Roti',
    description: 'Soft, thin roti folded like a handkerchief, perfect with curries.',
    speciality: 'Delicate and soft',
    price: 40,
    image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Chicken Curry',
    description: 'Traditional Bengali chicken curry with aromatic spices.',
    speciality: 'Home-style, rich flavor',
    price: 160,
    image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Paneer Masala',
    description: 'Paneer cooked in spicy masala gravy, served with roti or rice.',
    speciality: 'Vegetarian favorite',
    price: 140,
    image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Egg Roll',
    description: 'Paratha rolled with egg and veggies, served with tangy sauce.',
    speciality: 'Popular Kolkata street snack',
    price: 60,
    image: 'https://images.unsplash.com/photo-1603079659218-6b2b1e6b7b2e?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Fish Fry',
    description: 'Crispy fried fish fillet, Bengali style.',
    speciality: 'Fresh river fish, crunchy coating',
    price: 130,
    image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80'
  },
  // Add more items as needed
];

function Menu({ language = 'en' }) {
  const navigate = useNavigate();
  const t = {
    en: {
      title: 'Our Menu',
      item: 'Item Name',
      desc: 'Description',
      spec: 'Speciality',
      price: 'Price (₹)',
      items: menuItems
    },
    bn: {
      title: 'আমাদের মেনু',
      item: 'আইটেমের নাম',
      desc: 'বর্ণনা',
      spec: 'বিশেষত্ব',
      price: 'মূল্য (৳)',
      items: [
        { name: 'বিরিয়ানি', description: 'সুগন্ধি চাল, মাংস, মশলা ও আলু, কলকাতা স্টাইল।', speciality: 'আলুসহ কলকাতা বিরিয়ানি', price: 180, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80' },
        { name: 'নুডলস', description: 'সবজি ও চিকেন/পনির দিয়ে স্টার-ফ্রাইড নুডলস।', speciality: 'চাইনিজ-বাংলা ফিউশন', price: 110, image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80' },
        { name: 'মোমো', description: 'রসালো চিকেন/সবজি দিয়ে ভরা স্টিমড মোমো, মশলাদার চাটনির সাথে।', speciality: 'স্ট্রিট স্টাইল, রসালো ও মশলাদার', price: 120, image: 'https://images.unsplash.com/photo-1505250461405-494bba6b1735?auto=format&fit=crop&w=400&q=80' },
        { name: 'মোগলাই পরোটা', description: 'ডিম ও কিমা দিয়ে ভরা ক্রিসপি পরোটা, সালাদের সাথে পরিবেশন।', speciality: 'ক্লাসিক বাংলা স্ট্রিট ফুড', price: 90, image: 'https://images.unsplash.com/photo-1603079659218-6b2b1e6b7b2e?auto=format&fit=crop&w=400&q=80' },
        { name: 'রুমালি রুটি', description: 'নরম, পাতলা রুটি, কারির সাথে উপযুক্ত।', speciality: 'নরম ও পাতলা', price: 40, image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80' },
        { name: 'চিকেন কারি', description: 'সুগন্ধি মশলা দিয়ে তৈরি ঐতিহ্যবাহী বাংলা চিকেন কারি।', speciality: 'হোম-স্টাইল, সমৃদ্ধ স্বাদ', price: 160, image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80' },
        { name: 'পনির মাসালা', description: 'পনির মশলাদার গ্রেভিতে রান্না, রুটি বা ভাতের সাথে পরিবেশন।', speciality: 'ভেজিটেরিয়ান প্রিয়', price: 140, image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80' },
        { name: 'ডিম রোল', description: 'পরোটা, ডিম ও সবজি দিয়ে রোল, টক সসের সাথে পরিবেশন।', speciality: 'জনপ্রিয় কলকাতা স্ট্রিট স্ন্যাক', price: 60, image: 'https://images.unsplash.com/photo-1603079659218-6b2b1e6b7b2e?auto=format&fit=crop&w=400&q=80' },
        { name: 'ফিশ ফ্রাই', description: 'ক্রিসপি ফ্রাইড ফিশ ফিলেট, বাংলা স্টাইলে।', speciality: 'তাজা নদীর মাছ, ক্রাঞ্চি কোটিং', price: 130, image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80' },
      ]
    }
  };
  const l = t[language] || t.en;
  return (
    <div className="menu-bg">
      <button onClick={() => navigate(-1)} style={{margin:'1rem 0',padding:'0.5rem 1.2rem',background:'#eee',color:'#b22222',border:'none',borderRadius:6,fontWeight:'bold',fontSize:'1rem',cursor:'pointer',boxShadow:'0 1px 4px rgba(0,0,0,0.07)'}}>← Back</button>
      <div className="menu-container">
        <h2 className="menu-title">{l.title}</h2>
        <table className="menu-table">
          <thead>
            <tr>
              <th>{l.item}</th>
              <th>{l.desc}</th>
              <th>{l.spec}</th>
              <th>{l.price}</th>
            </tr>
          </thead>
          <tbody>
            {l.items.map((item, idx) => (
              <tr key={idx}>
                <td className="menu-item-name">
                  <img src={item.image} alt={item.name} style={{width:'70px',height:'70px',objectFit:'cover',borderRadius:'10px',marginRight:'1rem',verticalAlign:'middle',boxShadow:'0 2px 8px #b8860b22'}} />
                  <span style={{verticalAlign:'middle'}}>{item.name}</span>
                </td>
                <td>{item.description}</td>
                <td>{item.speciality}</td>
                <td className="menu-price">{language === 'bn' ? Number(item.price).toLocaleString('bn-BD', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }) : `₹${item.price}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Menu;
