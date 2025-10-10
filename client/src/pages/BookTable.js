import './BookTable.css';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function BookTable({ language = 'en' }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const booking = {
      name,
      date,
      time
    };
    try {
      const res = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking)
      });
      if (res.ok) {
        alert(language === 'bn' ? 'বুকিং সফলভাবে সম্পন্ন হয়েছে!' : 'Booking placed successfully!');
        setName('');
        setDate('');
        setTime('');
      } else {
        alert(language === 'bn' ? 'বুকিং জমা দিতে সমস্যা হয়েছে।' : 'Failed to place booking.');
      }
    } catch {
      alert(language === 'bn' ? 'সার্ভার সংযোগে সমস্যা হয়েছে।' : 'Server error.');
    }
  };

  const t = {
    en: {
      title: 'Book a Table',
      name: 'Your Name',
      date: 'Date',
      time: 'Time',
      book: 'Book',
    },
    bn: {
      title: 'টেবিল বুক করুন',
      name: 'আপনার নাম',
      date: 'তারিখ',
      time: 'সময়',
      book: 'বুক করুন',
    }
  };
  const l = t[language] || t.en;
  return (
    <div className="book-bg">
      <button onClick={() => navigate(-1)} style={{margin:'1rem 0',padding:'0.5rem 1.2rem',background:'#eee',color:'#b22222',border:'none',borderRadius:6,fontWeight:'bold',fontSize:'1rem',cursor:'pointer',boxShadow:'0 1px 4px rgba(0,0,0,0.07)'}}>← Back</button>
      <form onSubmit={handleSubmit} className="book-form">
        <h2>{l.title}</h2>
        <div className="book-row">
          <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder={l.name} required />
          <input type="date" value={date} onChange={e => setDate(e.target.value)} required placeholder={l.date} />
          <input type="time" value={time} onChange={e => setTime(e.target.value)} required placeholder={l.time} />
        </div>
        <button type="submit" className="book-btn">{l.book}</button>
      </form>
    </div>
  );
}

export default BookTable;
