import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const Navbar = ({ isAdmin = false }) => {
  const { user, logout } = useAuth()
  const { getCount } = useCart()

  return (
    <nav className="navbar">
      <Link to={isAdmin ? '/admin/dashboard' : '/'} className="navbar-brand">
        🍔Canteen {isAdmin && 'Admin'}
      </Link>
      <div className="navbar-menu">
        {user ? (
          isAdmin ? (
            <>
              <Link to="/admin/dashboard">Dashboard</Link>
              <Link to="/admin/products">Products</Link>
              <Link to="/admin/orders">Orders</Link>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/menu">Menu</Link>
              <Link to="/cart">
                Cart <span className="cart-badge">{getCount()}</span>
              </Link>
              <Link to="/orders">My Orders</Link>
              <button onClick={logout}>Logout</button>
            </>
          )
        ) : (
          <>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
            <Link to="/admin-login">Admin</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
