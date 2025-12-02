import { useState, useEffect } from 'react'
import { ordersAPI, productsAPI } from '../../services/api'
import Navbar from '../../components/Navbar'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    totalProducts: 0,
    totalRevenue: 0,
  })
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboard()
  }, [])

  const loadDashboard = async () => {
    try {
      const [ordersResponse, productsResponse] = await Promise.all([
        ordersAPI.getAllOrders(),
        productsAPI.getAll(),
      ])

      const orders = ordersResponse.data
      const products = productsResponse.data

      const revenue = orders.reduce((sum, order) => sum + parseFloat(order.total_amount), 0)
      const pending = orders.filter((o) => o.status === 'pending').length

      setStats({
        totalOrders: orders.length,
        pendingOrders: pending,
        totalProducts: products.length,
        totalRevenue: revenue,
      })

      setRecentOrders(orders.slice(0, 5))
    } catch (error) {
      console.error('Failed to load dashboard', error)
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
      <Navbar isAdmin />
      <div className="container">
        <h1 style={{ color: 'white', marginBottom: '2rem' }}>Admin Dashboard</h1>

        {loading ? (
          <div style={{ textAlign: 'center', color: 'white' }}>Loading...</div>
        ) : (
          <>
            <div className="dashboard-stats">
              <div className="stat-card">
                <div className="stat-value">{stats.totalOrders}</div>
                <div className="stat-label">Total Orders</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.pendingOrders}</div>
                <div className="stat-label">Pending Orders</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{stats.totalProducts}</div>
                <div className="stat-label">Total Products</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">${stats.totalRevenue.toFixed(2)}</div>
                <div className="stat-label">Total Revenue</div>
              </div>
            </div>

            <div className="table-container">
              <h3 style={{ marginBottom: '1rem' }}>Recent Orders</h3>
              {recentOrders.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#7f8c8d' }}>No orders yet</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>
                        <td>{order.user_name}</td>
                        <td>${order.total_amount.toFixed(2)}</td>
                        <td>
                          <span className={`order-status status-${order.status}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{formatDate(order.created_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default AdminDashboard
