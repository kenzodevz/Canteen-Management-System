import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar'

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="auth-container">
        <div className="auth-card">
          <h2>Welcome to Our Canteen</h2>
          <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
            Your one-stop solution for delicious meals
          </p>
          <div style={{ textAlign: 'center' }}>
            <Link to="/login">
              <button className="btn btn-primary" style={{ marginBottom: '1rem' }}>
                User Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="btn btn-secondary" style={{ marginBottom: '1rem' }}>
                Sign Up
              </button>
            </Link>
            <Link to="/admin-login">
              <button className="btn btn-danger">Admin Login</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
