import { useState, useEffect } from 'react'
import { ordersAPI } from '../../services/api'
import Navbar from '../../components/Navbar'
import Alert from '../../components/Alert'

const AdminOrders = () => {
  const [orders, setOrders] = useState([])
  const [message, setMessage] = useState({ text: '', type: '' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadOrders()
  }, [])

  const loadOrders = async () => {
    try {
      const response = await ordersAPI.getAllOrders()
      setOrders(response.data)
    } catch (error) {
      setMessage({ text: 'Failed to load orders', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await ordersAPI.updateStatus(orderId, newStatus)
      setMessage({ text: 'Order status updated successfully', type: 'success' })
      loadOrders()
    } catch (error) {
      setMessage({ text: 'Failed to update order status', type: 'error' })
      loadOrders()
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString()
  }

  return (
    <>
      <Navbar isAdmin />
      <div className="container">
        <h1 style={{ color: 'white', marginBottom: '2rem' }}>Manage Orders</h1>

        <Alert message={message.text} type={message.type} onClose={() => setMessage({ text: '', type: '' })} />

        {loading ? (
          <div style={{ textAlign: 'center', color: 'white' }}>Loading...</div>
        ) : orders.length === 0 ? (
          <div className="empty-state" style={{ background: 'white', borderRadius: '10px', padding: '3rem' }}>
            <div className="empty-state-icon">📦</div>
            <p>No orders yet</p>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <div className="order-id">Order #{order.id}</div>
                  <div style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>
                    Customer: {order.user_name} ({order.user_email})<br />
                    Date: {formatDate(order.created_at)}
                  </div>
                </div>
                <div>
                  <select
                    className={`order-status status-${order.status}`}
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    style={{
                      padding: '0.5rem',
                      borderRadius: '5px',
                      border: 'none',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    <option value="pending">PENDING</option>
                    <option value="preparing">PREPARING</option>
                    <option value="ready">READY</option>
                    <option value="completed">COMPLETED</option>
                    <option value="cancelled">CANCELLED</option>
                  </select>
                </div>
              </div>
              <div className="order-items">
                <strong>Items:</strong>
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <span>{item.name} x {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="order-total">Total: ${order.total_amount.toFixed(2)}</div>
            </div>
          ))
        )}
      </div>
    </>
  )
}

export default AdminOrders
