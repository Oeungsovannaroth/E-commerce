import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute, AdminRoute, GuestRoute } from './components/AuthRoutes';
import MainLayout from './layouts/MainLayout';
import Health from './pages/Health';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import VerifyEmail from './pages/auth/VerifyEmail';
import VerifyOtp from './pages/auth/VerifyOtp';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

// Profile Pages
import Profile from './pages/profile/Profile';
import Addresses from './pages/profile/Addresses';

// Customer Catalog Pages
import ProductList from './pages/catalog/ProductList';
import ProductDetails from './pages/catalog/ProductDetails';
import Search from './pages/catalog/Search';
import CategoryProducts from './pages/catalog/CategoryProducts';
import BrandProducts from './pages/catalog/BrandProducts';

// Admin Users Pages
import Users from './pages/admin/users/Users';
import UserDetails from './pages/admin/users/UserDetails';
import Roles from './pages/admin/users/Roles';
import Permissions from './pages/admin/users/Permissions';

// Admin Catalog Pages
import Categories from './pages/admin/catalog/Categories';
import Subcategories from './pages/admin/catalog/Subcategories';
import Brands from './pages/admin/catalog/Brands';
import Products from './pages/admin/catalog/Products';
import ProductCreate from './pages/admin/catalog/ProductCreate';
import ProductEdit from './pages/admin/catalog/ProductEdit';
import Attributes from './pages/admin/catalog/Attributes';
import Tags from './pages/admin/catalog/Tags';
import Collections from './pages/admin/catalog/Collections';
import Bundles from './pages/admin/catalog/Bundles';

const Home = () => <div className="p-8 text-2xl font-bold">Home Page (Public)</div>;
const AdminDashboard = () => <div className="p-8 text-2xl font-bold">Admin Dashboard</div>;
const NotFound = () => <div className="p-8 text-2xl font-bold text-red-500">404 Not Found</div>;

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/health" element={<Health />} />
            
            {/* Catalog Routes */}
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:slug" element={<ProductDetails />} />
            <Route path="/search" element={<Search />} />
            <Route path="/categories/:slug" element={<CategoryProducts />} />
            <Route path="/brands/:slug" element={<BrandProducts />} />

            {/* Guest Only Routes */}
            <Route element={<GuestRoute />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
            </Route>

            {/* Any Auth State for these, assuming they manage their own specific flow checks */}
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/verify-otp" element={<VerifyOtp />} />

            {/* Protected Routes (Requires Login) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile/addresses" element={<Addresses />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminRoute />}>
              <Route index element={<AdminDashboard />} />
              
              {/* Admin Users */}
              <Route path="users" element={<Users />} />
              <Route path="users/:id" element={<UserDetails />} />
              <Route path="roles" element={<Roles />} />
              <Route path="permissions" element={<Permissions />} />

              {/* Admin Catalog */}
              <Route path="categories" element={<Categories />} />
              <Route path="subcategories" element={<Subcategories />} />
              <Route path="brands" element={<Brands />} />
              <Route path="products" element={<Products />} />
              <Route path="products/create" element={<ProductCreate />} />
              <Route path="products/:id/edit" element={<ProductEdit />} />
              <Route path="attributes" element={<Attributes />} />
              <Route path="tags" element={<Tags />} />
              <Route path="collections" element={<Collections />} />
              <Route path="bundles" element={<Bundles />} />
            </Route>

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
