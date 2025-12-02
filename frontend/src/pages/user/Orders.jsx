import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ordersAPI } from '../../services/api'
import Navbar from '../../components/Navbar'
import Alert from '../../components/Alert'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadOrders()
  }, [])

  const loadOrders = async () => {
    try {
      const response = await ordersAPI.getUserOrders()
      setOrders(response.data)
    } catch (err) {
      setError('Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString()
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <h1 style={{ color: 'white', marginBottom: '2rem' }}>My Orders</h1>

        <Alert message={error} type="error" onClose={() => setError('')} />

        {loading ? (
          <div style={{ textAlign: 'center', color: 'white' }}>Loading...</div>
        ) : orders.length === 0 ? (
          <div className="empty-state" style={{ background: 'white', borderRadius: '10px', padding: '3rem' }}>
            <div className="empty-state-icon">📦</div>
            <p>No orders yet</p>
            <Link to="/menu">
              <button className="btn btn-primary">Start Shopping</button>
            </Link>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <div className="order-id">Order #{order.id}</div>
                  <div style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>
                    {formatDate(order.created_at)}
                  </div>
                </div>
                <span className={`order-status status-${order.status}`}>
                  {order.status.toUpperCase()}
                </span>
              </div>
              <div className="order-items">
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

export default Orders
