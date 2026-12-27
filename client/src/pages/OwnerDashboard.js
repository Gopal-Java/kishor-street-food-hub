import React, { useEffect, useState } from 'react';
import { api } from '../api';
import './OwnerDashboard.css';

const emptyMenu = { name: '', bengaliName: '', description: '', category: 'Snacks', price: '', image: '', available: true };

function OwnerDashboard() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState('');
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [menu, setMenu] = useState([]);
  const [menuForm, setMenuForm] = useState(emptyMenu);
  const [editingId, setEditingId] = useState(null);
  const [tab, setTab] = useState('menu');
  const [loading, setLoading] = useState(false);

  const adminHeaders = () => ({ 'Content-Type': 'application/json', 'x-admin-password': password });

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [orderData, bookingData, menuData] = await Promise.all([
        api('/api/orders', { headers: { 'x-admin-password': password } }),
        api('/api/bookings', { headers: { 'x-admin-password': password } }),
        api('/api/menu?admin=true')
      ]);
      setOrders(orderData);
      setBookings(bookingData);
      setMenu(menuData);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { if (authenticated) loadAdminData(); }, [authenticated]);

  const login = async event => {
    event.preventDefault();
    try {
      await api('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
      setAuthenticated(true);
      setError('');
    } catch (err) { setError(err.message); }
  };

  const saveMenu = async event => {
    event.preventDefault();
    try {
      if (editingId) {
        await api(`/api/menu/${editingId}`, { method: 'PATCH', headers: adminHeaders(), body: JSON.stringify(menuForm) });
      } else {
        await api('/api/menu', { method: 'POST', headers: adminHeaders(), body: JSON.stringify(menuForm) });
      }
      setMenuForm(emptyMenu);
      setEditingId(null);
      await loadAdminData();
    } catch (err) { setError(err.message); }
  };

  const editMenu = item => {
    setEditingId(item.id);
    setMenuForm({ name: item.name, bengaliName: item.bengaliName || '', description: item.description || '', category: item.category || 'Other', price: item.price, image: item.image || '', available: item.available });
    setTab('menu');
  };

  const deleteMenu = async id => {
    if (!window.confirm('Remove this menu item?')) return;
    try {
      await api(`/api/menu/${id}`, { method: 'DELETE', headers: adminHeaders() });
      await loadAdminData();
    } catch (err) { setError(err.message); }
  };

  const toggleAvailable = async item => {
    try {
      await api(`/api/menu/${item.id}`, { method: 'PATCH', headers: adminHeaders(), body: JSON.stringify({ available: !item.available }) });
      await loadAdminData();
    } catch (err) { setError(err.message); }
  };

  const updateOrder = async (id, status, amount) => {
    await api(`/api/orders/${id}`, { method: 'PATCH', headers: adminHeaders(), body: JSON.stringify({ status, amount }) });
    await loadAdminData();
  };

  const updateBooking = async (id, status, amount) => {
    await api(`/api/bookings/${id}`, { method: 'PATCH', headers: adminHeaders(), body: JSON.stringify({ status, amount }) });
    await loadAdminData();
  };

  if (!authenticated) {
    return (
      <main className="owner-login-page">
        <form className="owner-login-card" onSubmit={login}>
          <span>OWNER ACCESS</span>
          <h1>Restaurant Dashboard</h1>
          <p>Manage menu, orders and table bookings.</p>
          <input type="password" value={password} onChange={event => setPassword(event.target.value)} placeholder="Admin password" required />
          {error && <div className="owner-error">{error}</div>}
          <button type="submit">Sign in</button>
        </form>
      </main>
    );
  }

  return (
    <main className="dashboard-page">
      <aside className="dashboard-sidebar">
        <h1>Kishore</h1>
        <button className={tab === 'menu' ? 'active' : ''} onClick={() => setTab('menu')}>Menu</button>
        <button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>Orders <b>{orders.length}</b></button>
        <button className={tab === 'bookings' ? 'active' : ''} onClick={() => setTab('bookings')}>Bookings <b>{bookings.length}</b></button>
        <button className="logout" onClick={() => { setAuthenticated(false); setPassword(''); }}>Logout</button>
      </aside>

      <section className="dashboard-content">
        <header><div><small>RESTAURANT ADMIN</small><h2>{tab === 'menu' ? 'Menu management' : tab === 'orders' ? 'Customer orders' : 'Table bookings'}</h2></div><button onClick={loadAdminData}>Refresh</button></header>
        {error && <div className="owner-error">{error}</div>}
        {loading ? <p>Loading...</p> : (
          tab === 'menu' ? (
            <div className="dashboard-grid">
              <form className="menu-editor" onSubmit={saveMenu}>
                <h3>{editingId ? 'Edit menu item' : 'Add menu item'}</h3>
                <input value={menuForm.name} onChange={e => setMenuForm({ ...menuForm, name: e.target.value })} placeholder="English name" required />
                <input value={menuForm.bengaliName} onChange={e => setMenuForm({ ...menuForm, bengaliName: e.target.value })} placeholder="Bengali name" />
                <input value={menuForm.category} onChange={e => setMenuForm({ ...menuForm, category: e.target.value })} placeholder="Category" />
                <input type="number" min="0" value={menuForm.price} onChange={e => setMenuForm({ ...menuForm, price: e.target.value })} placeholder="Price (₹)" required />
                <input value={menuForm.image} onChange={e => setMenuForm({ ...menuForm, image: e.target.value })} placeholder="Image URL (optional)" />
                <textarea value={menuForm.description} onChange={e => setMenuForm({ ...menuForm, description: e.target.value })} placeholder="Description" />
                <label className="available-check"><input type="checkbox" checked={menuForm.available} onChange={e => setMenuForm({ ...menuForm, available: e.target.checked })} /> Available to customers</label>
                <button type="submit">{editingId ? 'Update item' : 'Add item'}</button>
                {editingId && <button type="button" className="cancel-button" onClick={() => { setEditingId(null); setMenuForm(emptyMenu); }}>Cancel edit</button>}
              </form>

              <div className="menu-admin-list">
                {menu.map(item => (
                  <article key={item.id} className="menu-admin-row">
                    <div className="menu-admin-thumb">{item.image ? <img src={item.image} alt="" /> : <span>🍽️</span>}</div>
                    <div><h3>{item.name}</h3><p>{item.category} · ₹{item.price}</p><small className={item.available ? 'is-live' : 'is-hidden'}>{item.available ? 'Available' : 'Hidden'}</small></div>
                    <div className="row-actions"><button onClick={() => toggleAvailable(item)}>{item.available ? 'Hide' : 'Show'}</button><button onClick={() => editMenu(item)}>Edit</button><button className="danger-action" onClick={() => deleteMenu(item.id)}>Delete</button></div>
                  </article>
                ))}
              </div>
            </div>
          ) : tab === 'orders' ? (
            <div className="data-list">
              {orders.map(order => (
                <article className="data-row" key={order.id}>
                  <div><h3>{order.customerName}</h3><p>{order.phone} · {new Date(order.createdAt).toLocaleString()}</p><small>{Array.isArray(order.items) ? order.items.map(item => `${item.food} × ${item.quantity}`).join(', ') : ''}</small></div>
                  <select defaultValue={order.status} onChange={e => updateOrder(order.id, e.target.value, order.amount)}><option>Pending</option><option>Preparing</option><option>Out for Delivery</option><option>Delivered</option><option>Cancelled</option></select>
                  <input type="number" defaultValue={order.amount || ''} placeholder="Amount" onBlur={e => updateOrder(order.id, order.status, e.target.value)} />
                </article>
              ))}
              {!orders.length && <p>No orders yet.</p>}
            </div>
          ) : (
            <div className="data-list">
              {bookings.map(booking => (
                <article className="data-row" key={booking.id}>
                  <div><h3>{booking.name}</h3><p>{booking.date} at {booking.time}</p></div>
                  <select defaultValue={booking.status} onChange={e => updateBooking(booking.id, e.target.value, booking.amount)}><option>Pending</option><option>Completed</option><option>Cancelled</option><option>No Show</option></select>
                  <input type="number" defaultValue={booking.amount || ''} placeholder="Amount" onBlur={e => updateBooking(booking.id, booking.status, e.target.value)} />
                </article>
              ))}
              {!bookings.length && <p>No bookings yet.</p>}
            </div>
          )
        )}
      </section>
    </main>
  );
}

export default OwnerDashboard;
