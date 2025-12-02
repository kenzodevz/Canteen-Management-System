import { useState, useEffect } from 'react'
import { productsAPI } from '../../services/api'
import Navbar from '../../components/Navbar'
import Alert from '../../components/Alert'


const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Main Course',
    image: 'default.jpg',
    availability: true,
  })
  const [message, setMessage] = useState({ text: '', type: '' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const response = await productsAPI.getAllAdmin()
      setProducts(response.data)
    } catch (error) {
      setMessage({ text: 'Failed to load products', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const resetImageSelection = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview)
    }
    setSelectedImage(null)
    setImagePreview(null)
  }

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product)
      setFormData({
        name: product.name,
        description: product.description || '',
        price: product.price,
        category: product.category,
        image: product.image,
        availability: product.availability,
      })
      resetImageSelection()
    } else {
      setEditingProduct(null)
      setFormData({
        name: '',
        description: '',
        price: '',
        category: 'Main Course',
        image: 'default.jpg',
        availability: true,
      })
      resetImageSelection()
    }
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingProduct(null)
    resetImageSelection()
  }

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData({ ...formData, [e.target.name]: value })
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0] || null
    setSelectedImage(file)
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview)
    }
    setImagePreview(file ? URL.createObjectURL(file) : null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = new FormData()
      payload.append('name', formData.name)
      payload.append('description', formData.description)
      payload.append('price', formData.price)
      payload.append('category', formData.category)
      payload.append('availability', formData.availability ? '1' : '0')
      if (editingProduct) {
        payload.append('id', editingProduct.id)
      }
      if (selectedImage) {
        payload.append('image', selectedImage)
      } else if (formData.image) {
        payload.append('image', formData.image)
      }

      if (editingProduct) {
        await productsAPI.update(payload)
        setMessage({ text: 'Product updated successfully', type: 'success' })
      } else {
        await productsAPI.create(payload)
        setMessage({ text: 'Product created successfully', type: 'success' })
      }
      closeModal()
      loadProducts()
    } catch (error) {
      setMessage({ text: error.response?.data?.message || 'Failed to save product', type: 'error' })
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    try {
      await productsAPI.delete(id)
      setMessage({ text: 'Product deleted successfully', type: 'success' })
      loadProducts()
    } catch (error) {
      setMessage({ text: 'Failed to delete product', type: 'error' })
    }
  }

  return (
    <>
      <Navbar isAdmin />
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ color: 'white', margin: 0 }}>Manage Products</h1>
          <button className="btn btn-success" onClick={() => openModal()}>
            Add New Product
          </button>
        </div>

        <Alert message={message.text} type={message.type} onClose={() => setMessage({ text: '', type: '' })} />

        <div className="table-container">
          {loading ? (
            <p style={{ textAlign: 'center' }}>Loading...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Available</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>{product.availability ? '✓' : '✗'}</td>
                    <td>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => openModal(product)}
                        style={{ marginRight: '0.5rem' }}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal active">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
              <button className="modal-close" onClick={closeModal}>
                &times;
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Product Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label htmlFor="price">Price</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  step="0.01"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="Main Course">Main Course</option>
                  <option value="Sides">Sides</option>
                  <option value="Beverages">Beverages</option>
                  <option value="Desserts">Desserts</option>
                  <option value="Salads">Salads</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="image">Product Image</label>
                <input
                  type="file"
                  id="image"
                  accept="image/*"
                  onChange={handleFileChange}
                />
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    style={{ marginTop: '0.5rem', maxWidth: '150px', borderRadius: '4px' }}
                  />
                )}
              </div>
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    name="availability"
                    checked={formData.availability}
                    onChange={handleChange}
                  />
                  {' '}Available
                </label>
              </div>
              <button type="submit" className="btn btn-primary">
                Save Product
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default AdminProducts
