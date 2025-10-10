import React from 'react';
import './AdminOrders.css';

function AdminOrders({ orders }) {
  return (
    <div className="admin-orders">
      <h2>Order List</h2>
      <table>
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Order</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, idx) => (
            <tr key={idx}>
              <td>{order.customerName}</td>
              <td>{order.phone}</td>
              <td>{order.address}</td>
              <td>{order.food} x {order.quantity}</td>
              <td>{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminOrders;
