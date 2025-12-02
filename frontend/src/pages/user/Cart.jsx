import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { ordersAPI } from '../../services/api'
import Navbar from '../../components/Navbar'
import Alert from '../../components/Alert'
const getImageUrl = (imagePath) => {
  if (!imagePath) return null
  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath
  }
  const normalizedPath = imagePath.replace(/^\/+/, '')
  return `http://localhost/canteen/${normalizedPath}`
}

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, getTotal, clearCart } = useCart()
  const [message, setMessage] = useState({ text: '', type: '' })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      setMessage({ text: 'Cart is empty', type: 'error' })
      return
    }

    setLoading(true)
    try {
      await ordersAPI.create(cart)
      setMessage({ text: 'Order placed successfully!', type: 'success' })
      clearCart()
      setTimeout(() => navigate('/orders'), 1500)
    } catch (error) {
      setMessage({ text: error.response?.data?.message || 'Failed to place order', type: 'error' })
    } finally {
      setLoading(false)
    }
  }



  return (
    <>
      <Navbar />
      <div className="container">
        <div className="cart-container">
          <h2 style={{ marginBottom: '1.5rem' }}>Shopping Cart</h2>

          <Alert message={message.text} type={message.type} onClose={() => setMessage({ text: '', type: '' })} />

          {cart.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🛒</div>
              <p>Your cart is empty</p>
              <Link to="/menu">
                <button className="btn btn-primary">Browse Menu</button>
              </Link>
            </div>
          ) : (
            <>
              <div>
                {cart.map((item) => (
                  <div key={item.product_id} className="cart-item">
                    <div className="cart-item-image">
                      {getImageUrl(item.image) ? (
                        <img
                          src={getImageUrl(item.image)}
                          alt={item.name}
                          style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                        />
                      ) : (
                        ''
                      )}
                    </div>
                    <div className="cart-item-info">
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-price">${item.price.toFixed(2)} each</div>
                    </div>
                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(item.product_id, item.quantity - 1)}>
                        -
                      </button>
                      <span style={{ color: 'black'}}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product_id, item.quantity + 1)}>
                        +
                      </button>
                    </div>
                    <div style={{ fontWeight: 600, color: 'white'}}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeFromCart(item.product_id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="cart-total">Total: ${getTotal().toFixed(2)}</div>
              <button
                className="btn btn-primary"
                onClick={handlePlaceOrder}
                disabled={loading}
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default Cart
