import React, { useEffect, useState } from 'react';
import './OwnerDashboard.css';

const OWNER_PASSWORD = 'kishore2025'; // Hardcoded password

function OwnerDashboard() {
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [statusEdits, setStatusEdits] = useState({});
  const [amountEdits, setAmountEdits] = useState({});
  const [bookingStatusEdits, setBookingStatusEdits] = useState({});
  const [bookingAmountEdits, setBookingAmountEdits] = useState({});

  // Helper: group orders by date and calculate total amount
  const datewiseSummary = React.useMemo(() => {
    const summary = {};
    orders.forEach(order => {
      const date = new Date(order.createdAt).toLocaleDateString();
      const amount = Number(order.amount) || 0; // expects order.amount field
      if (!summary[date]) {
        summary[date] = { totalAmount: 0, count: 0 };
      }
      summary[date].totalAmount += amount;
      summary[date].count += 1;
    });
    return summary;
  }, [orders]);

  useEffect(() => {
    if (!authenticated) return;
    async function fetchData() {
      setLoading(true);
      const ordersRes = await fetch('http://localhost:5000/api/orders');
      const bookingsRes = await fetch('http://localhost:5000/api/bookings');
      setOrders(await ordersRes.json());
      setBookings(await bookingsRes.json());
      setLoading(false);
    }
    fetchData();
  }, [authenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === OWNER_PASSWORD) {
      setAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password.');
    }
  };

  if (!authenticated) {
    return (
      <div className="owner-dashboard" style={{maxWidth:400,margin:'4rem auto',background:'#fff',padding:'2rem',borderRadius:8,boxShadow:'0 2px 8px rgba(0,0,0,0.07)'}}>
        <h1>Owner Login</h1>
        <form onSubmit={handleLogin}>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter owner password" style={{padding:'0.7rem',width:'100%',marginBottom:'1rem'}} />
          <button type="submit" style={{background:'#b22222',color:'#fff',padding:'0.7rem 2rem',border:'none',borderRadius:6,fontWeight:'bold',fontSize:'1.1rem',cursor:'pointer'}}>Login</button>
        </form>
        {error && <p style={{color:'red',marginTop:'1rem'}}>{error}</p>}
      </div>
    );
  }

  const handleLogout = () => {
    setAuthenticated(false);
    setPassword('');
  };

  const handleStatusChange = (id, value) => {
    setStatusEdits(edits => ({ ...edits, [id]: value }));
  };

  const handleAmountChange = (id, value) => {
    setAmountEdits(edits => ({ ...edits, [id]: value }));
  };

  const handleBookingStatusChange = (id, value) => {
    setBookingStatusEdits(edits => ({ ...edits, [id]: value }));
  };
  const handleBookingAmountChange = (id, value) => {
    setBookingAmountEdits(edits => ({ ...edits, [id]: value }));
  };

  const handleStatusSubmit = async (id) => {
    const newStatus = statusEdits[id];
    const newAmount = amountEdits[id];
    await fetch(`http://localhost:5000/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus, amount: newAmount })
    });
    setOrders(orders => orders.map(ord => ord.id === id ? { ...ord, status: newStatus, amount: newAmount ?? ord.amount } : ord));
  };

  // Booking status/amount submit
  const handleBookingSubmit = async (idx) => {
    const booking = bookings[idx];
    const newStatus = bookingStatusEdits[booking.id] ?? booking.status;
    const newAmount = bookingAmountEdits[booking.id];
    await fetch(`http://localhost:5000/api/bookings/${booking.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus, amount: newAmount })
    });
    setBookings(bookings => bookings.map((b, i) => i === idx ? { ...b, status: newStatus, amount: newAmount ?? b.amount } : b));
  };

  return (
    <div className="owner-dashboard">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h1>Owner Dashboard</h1>
        <button onClick={handleLogout} style={{background:'#b22222',color:'#fff',padding:'0.5rem 1.2rem',border:'none',borderRadius:6,fontWeight:'bold',fontSize:'1rem',cursor:'pointer'}}>Logout</button>
      </div>
      {loading ? <p>Loading...</p> : (
        <>
          <section>
            <h2>Order Summary (Datewise)</h2>
            <table className="owner-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Total Orders</th>
                  <th>Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(datewiseSummary).map(([date, { totalAmount, count }]) => (
                  <tr key={date}>
                    <td>{date}</td>
                    <td>{count}</td>
                    <td>{totalAmount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section>
            <h2>Orders</h2>
            <table className="owner-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Items</th>
                  <th>Address</th>
                  <th>Status</th>
                  <th>Amount (INR)</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, i) => (
                  <tr key={o.id || i}>
                    <td>{o.customerName}</td>
                    <td>{o.phone}</td>
                    <td>
                      {Array.isArray(o.items) ? (
                        <ul style={{margin:0,padding:0,listStyle:'none'}}>
                          {o.items.map((item, idx) => (
                            <li key={idx} style={{marginBottom:'0.3rem'}}>
                              <span style={{fontWeight:'bold'}}>{item.food}</span> <span style={{color:'#555'}}>x {item.quantity}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span>
                          <span style={{fontWeight:'bold'}}>{o.food}</span> <span style={{color:'#555'}}>x {o.quantity}</span>
                        </span>
                      )}
                    </td>
                    <td>{`${o.postcode}, ${o.village}, ${o.landmark}`}</td>
                    <td>
                      <form onSubmit={e => { e.preventDefault(); handleStatusSubmit(o.id); }} style={{display:'flex',alignItems:'center',gap:'0.5rem'}}>
                        <select value={statusEdits[o.id] ?? o.status} onChange={e => handleStatusChange(o.id, e.target.value)}>
                          <option value="Pending">Pending</option>
                          <option value="Preparing">Preparing</option>
                          <option value="Completed">Completed</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Payment Done">Payment Done</option>
                        </select>
                        <input type="number" min="0" step="1" placeholder="Amount" value={amountEdits[o.id] ?? o.amount ?? ''} onChange={e => handleAmountChange(o.id, e.target.value)} style={{width:'6rem',padding:'0.2rem',borderRadius:4,border:'1px solid #ccc'}} />
                        <button type="submit" style={{background:'#fcb69f',color:'#b22222',border:'none',borderRadius:4,padding:'0.3rem 0.8rem',fontWeight:'bold',cursor:'pointer'}}>Submit</button>
                      </form>
                    </td>
                    <td>{o.amount ? Number(o.amount).toLocaleString('en-IN', { style: 'currency', currency: 'INR' }) : '-'}</td>
                    <td>{new Date(o.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section>
            <h2>Bookings</h2>
            <table className="owner-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Amount (INR)</th>
                  <th>Booked At</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b, i) => (
                  <tr key={b.id || i}>
                    <td>{b.name}</td>
                    <td>{b.date}</td>
                    <td>{b.time}</td>
                    <td>
                      <select value={bookingStatusEdits[b.id] ?? b.status} onChange={e => handleBookingStatusChange(b.id, e.target.value)}>
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="No Show">No Show</option>
                      </select>
                    </td>
                    <td>
                      <input type="number" min="0" step="1" placeholder="Amount" value={bookingAmountEdits[b.id] ?? b.amount ?? ''} onChange={e => handleBookingAmountChange(b.id, e.target.value)} style={{width:'6rem',padding:'0.2rem',borderRadius:4,border:'1px solid #ccc'}} />
                    </td>
                    <td>{new Date(b.createdAt).toLocaleString()}</td>
                    <td>
                      <button onClick={() => handleBookingSubmit(i)} style={{background:'#fcb69f',color:'#b22222',border:'none',borderRadius:4,padding:'0.3rem 0.8rem',fontWeight:'bold',cursor:'pointer'}}>Submit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  );
}

export default OwnerDashboard;
