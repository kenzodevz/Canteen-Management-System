import axios from 'axios'

const API_BASE_URL = 'http://localhost/canteen/api'

const api = axios.create({
  baseURL: API_BASE_URL,
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth APIs
export const authAPI = {
  signup: (data) => api.post('/auth/signup.php', data),
  login: (email, password, role = 'user') => api.post('/auth/login.php', { email, password, role }),
}

// Products APIs
export const productsAPI = {
  getAll: () => api.get('/products/get_all.php'),
  getAllAdmin: () => api.get('/products/get_all_admin.php'),
  create: (data, config = {}) => api.post('/products/create.php', data, config),
  update: (data, config = {}) => api.post('/products/update.php', data, config),
  delete: (id) => api.post('/products/delete.php', { id }),
}

// Orders APIs
export const ordersAPI = {
  create: (items) => api.post('/orders/create.php', { items }),
  getUserOrders: () => api.get('/orders/get_user_orders.php'),
  getAllOrders: () => api.get('/orders/get_all_orders.php'),
  updateStatus: (order_id, status) => api.post('/orders/update_status.php', { order_id, status }),
}

export default api
