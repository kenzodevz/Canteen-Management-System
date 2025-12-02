import { useState, useEffect } from 'react'
import { useCart } from '../../context/CartContext'
import { productsAPI } from '../../services/api'
import Navbar from '../../components/Navbar'
import Alert from '../../components/Alert'

const Menu = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [quantities, setQuantities] = useState({})
  const [message, setMessage] = useState({ text: '', type: '' })
  const [loading, setLoading] = useState(true)

  const { addToCart } = useCart()

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const response = await productsAPI.getAll()
      const data = response.data
      setProducts(data)
      setFilteredProducts(data)

      // Extract unique categories
      const uniqueCategories = [...new Set(data.map((p) => p.category))]
      setCategories(uniqueCategories)

      // Initialize quantities
      const initialQuantities = {}
      data.forEach((p) => {
        initialQuantities[p.id] = 1
      })
      setQuantities(initialQuantities)
    } catch (error) {
      setMessage({ text: 'Failed to load products', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const filterByCategory = (category) => {
    setActiveCategory(category)
    if (category === 'all') {
      setFilteredProducts(products)
    } else {
      setFilteredProducts(products.filter((p) => p.category === category))
    }
  }

  const changeQuantity = (productId, change) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + change),
    }))
  }

  const handleAddToCart = (product) => {
    const quantity = quantities[product.id] || 1
    addToCart(product, quantity)
    setMessage({ text: `${product.name} added to cart!`, type: 'success' })
    setQuantities((prev) => ({ ...prev, [product.id]: 1 }))
    setTimeout(() => setMessage({ text: '', type: '' }), 3000)
  }

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null
    if (/^https?:\/\//i.test(imagePath)) {
      return imagePath
    }
    const normalizedPath = imagePath.replace(/^\/+/, '')
    return `http://localhost/canteen/${normalizedPath}`
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <h1 style={{ color: 'white', marginBottom: '2rem' }}>Our Menu</h1>

        <Alert message={message.text} type={message.type} onClose={() => setMessage({ text: '', type: '' })} />

        <div className="category-filter">
          <button
            className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => filterByCategory('all')}
          >
            All Items
          </button>
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => filterByCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', color: 'black' }}>Loading...</div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  {getImageUrl(product.image) ? (
                    <img
                      src={getImageUrl(product.image)}
                      alt={product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }}
                    />
                  ) : (
                    '🍽️'
                  )}
                </div>
                <div className="product-info">
                  <div className="product-name">{product.name}</div>
                  <div className="product-description">{product.description}</div>
                  <div className="product-price">${product.price.toFixed(2)}</div>
                  <div className="product-actions">
                    <div className="quantity-control">
                      <button onClick={() => changeQuantity(product.id, -1)}>-</button>
                      <span style={{ color: '#212436ff' }}>{quantities[product.id] || 1}</span>
                      <button onClick={() => changeQuantity(product.id, 1)}>+</button>
                    </div>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default Menu
