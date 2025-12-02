# Canteen Management System - React Frontend

A modern React-based frontend for the Canteen Management System with routing, context API for state management, and a clean component architecture.

## Tech Stack

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool and dev server
- **Context API** - State management (Auth & Cart)

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable components
│   │   ├── AdminRoute.jsx   # Admin route protection
│   │   ├── Alert.jsx        # Alert notifications
│   │   ├── Navbar.jsx       # Navigation bar
│   │   └── ProtectedRoute.jsx # User route protection
│   ├── context/             # React Context providers
│   │   ├── AuthContext.jsx  # Authentication state
│   │   └── CartContext.jsx  # Shopping cart state
│   ├── pages/               # Page components
│   │   ├── user/            # User pages
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Menu.jsx
│   │   │   ├── Cart.jsx
│   │   │   └── Orders.jsx
│   │   └── admin/           # Admin pages
│   │       ├── AdminLogin.jsx
│   │       ├── AdminDashboard.jsx
│   │       ├── AdminProducts.jsx
│   │       └── AdminOrders.jsx
│   ├── services/            # API services
│   │   └── api.js           # Axios configuration & API calls
│   ├── App.jsx              # Main app component with routes
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
└── package.json             # Dependencies
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- XAMPP with Apache and MySQL running

### Setup Steps

1. **Navigate to frontend directory**
   ```bash
   cd c:\xampp\htdocs\canteen\frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost/canteen/api

## Available Scripts

- `npm run dev` - Start development server (port 3000)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features

### User Features
- ✅ User registration and login
- ✅ Browse menu with category filters
- ✅ Add items to cart with quantity control
- ✅ View and manage shopping cart
- ✅ Place orders
- ✅ View order history with status tracking
- ✅ Persistent cart (localStorage)

### Admin Features
- ✅ Admin authentication
- ✅ Dashboard with statistics
- ✅ Product management (CRUD)
- ✅ Order management
- ✅ Update order status in real-time

## State Management

### AuthContext
Manages user authentication state:
- `user` - Current user data
- `token` - Authentication token
- `login()` - Login user
- `logout()` - Logout user
- `isAuthenticated()` - Check auth status
- `isAdmin()` - Check admin role

### CartContext
Manages shopping cart state:
- `cart` - Cart items array
- `addToCart()` - Add item to cart
- `removeFromCart()` - Remove item
- `updateQuantity()` - Update item quantity
- `clearCart()` - Clear all items
- `getTotal()` - Calculate total price
- `getCount()` - Get total item count

## Routing

### Public Routes
- `/` - Home page
- `/login` - User login
- `/signup` - User registration
- `/admin-login` - Admin login

### Protected User Routes
- `/menu` - Browse products
- `/cart` - Shopping cart
- `/orders` - Order history

### Protected Admin Routes
- `/admin/dashboard` - Admin dashboard
- `/admin/products` - Product management
- `/admin/orders` - Order management

## API Integration

The frontend communicates with the PHP backend API using Axios. All API calls are centralized in `src/services/api.js`.

### API Configuration
```javascript
const API_BASE_URL = 'http://localhost/canteen/api'
```

### Authentication
Tokens are automatically attached to requests via Axios interceptors.

## Styling

- CSS-in-JS approach with global styles in `index.css`
- Responsive design with mobile-first approach
- Modern gradient backgrounds
- Smooth transitions and hover effects
- Color scheme using CSS variables

## Environment Variables

For production, update the API base URL in `src/services/api.js`:
```javascript
const API_BASE_URL = 'https://your-domain.com/api'
```

## Building for Production

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Output directory**
   - Built files will be in `dist/` folder

3. **Deploy**
   - Copy contents of `dist/` to your web server
   - Ensure backend API is accessible

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### CORS Issues
- Ensure backend CORS headers are properly configured
- Check `api/config/cors.php`

### API Connection Failed
- Verify XAMPP Apache is running
- Check API base URL in `src/services/api.js`
- Ensure backend is at `http://localhost/canteen/api`

### Build Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm cache clean --force`

### State Not Persisting
- Check browser localStorage
- Ensure localStorage is not disabled
- Clear localStorage if corrupted: `localStorage.clear()`

## Development Tips

1. **Hot Module Replacement (HMR)**
   - Vite provides instant HMR for fast development

2. **React DevTools**
   - Install React DevTools browser extension for debugging

3. **Component Structure**
   - Keep components small and focused
   - Use custom hooks for reusable logic
   - Leverage Context API for global state

## Future Enhancements

- [ ] Add loading skeletons
- [ ] Implement search functionality
- [ ] Add product images upload
- [ ] Real-time order updates (WebSocket)
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Advanced filtering and sorting
- [ ] User profile management
- [ ] Order rating and reviews

## License

This project is open-source and available for educational purposes.
