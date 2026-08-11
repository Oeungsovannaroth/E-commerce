import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-gray-800">
          E-commerce Foundation
        </Link>
        <nav className="space-x-4">
          <Link to="/products" className="text-gray-600 hover:text-gray-900">Products</Link>
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="text-gray-600 hover:text-gray-900">Profile</Link>
              {user?.roles?.some((r: any) => r.slug === 'admin') && (
                <Link to="/admin" className="text-indigo-600 hover:text-indigo-900 font-medium">Admin</Link>
              )}
              <button onClick={logout} className="text-red-600 hover:text-red-800">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 hover:text-gray-900">Login</Link>
              <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
