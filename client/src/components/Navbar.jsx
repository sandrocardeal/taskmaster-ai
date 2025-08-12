import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../App';
import { LogOut, BarChart3, CheckSquare, Crown, User, Palette } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-dark-800 shadow-sm border-b border-primary-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">TaskMaster AI</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {/* Navigation Links */}
            <Link
              to="/dashboard"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/dashboard')
                  ? 'bg-primary-600/20 text-primary-400'
                  : 'text-gray-300 hover:text-white hover:bg-dark-700'
              }`}
            >
              <CheckSquare className="w-4 h-4 inline mr-2" />
              Tarefas
            </Link>

            {user?.subscription === 'premium' && (
              <Link
                to="/analytics"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/analytics')
                    ? 'bg-primary-600/20 text-primary-400'
                    : 'text-gray-300 hover:text-white hover:bg-dark-700'
                }`}
              >
                <BarChart3 className="w-4 h-4 inline mr-2" />
                Analytics
              </Link>
            )}

            <Link
              to="/customization"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/customization')
                  ? 'bg-primary-600/20 text-primary-400'
                  : 'text-gray-300 hover:text-white hover:bg-dark-700'
              }`}
            >
              <Palette className="w-4 h-4 inline mr-2" />
              Personalizar
            </Link>

            {user?.subscription !== 'premium' && (
              <Link
                to="/pricing"
                className="px-3 py-2 rounded-md text-sm font-medium text-blue-400 hover:text-blue-300 hover:bg-blue-900/20 transition-colors"
              >
                <Crown className="w-4 h-4 inline mr-2" />
                Upgrade
              </Link>
            )}

            {/* User Menu */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-white">{user?.name}</p>
                  <div className="flex items-center space-x-1">
                    <p className="text-xs text-gray-400">{user?.subscription}</p>
                    {user?.subscription === 'premium' && (
                      <Crown className="w-3 h-3 text-blue-400" />
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-white hover:bg-dark-700 rounded-md transition-colors"
                title="Sair"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;