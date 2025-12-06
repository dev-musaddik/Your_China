import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiLogOut, FiSearch, FiGlobe } from 'react-icons/fi';
import { logout } from '../../redux/slices/authSlice';
import { useLanguage } from '../../i18n/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

/**
 * Navbar Component - Your China
 * Professional Academy Navigation with Bilingual Support
 */
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const { itemCount } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { name: t('home'), path: '/' },
    { name: t('aboutUs'), path: '/about' },
    { name: t('insights'), path: '/insights' },
    { name: t('academy'), path: '/academy' },
    { name: t('contactUs'), path: '/contact' },
  ];

  return (
    <nav className="bg-[#0a4d3c] shadow-lg sticky top-0 z-50 border-b border-[#0d5e49]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/20 group-hover:bg-white/20 transition-all duration-300">
              <FiGlobe className="w-8 h-8 text-[#fbbf24]" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-display font-bold text-white tracking-wide leading-none">
                Your <span className="text-[#fbbf24]">China</span>
              </span>
              <span className="text-[10px] text-gray-300 uppercase tracking-[0.2em] font-medium">
                Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-gray-200 hover:text-white font-sans font-medium transition-colors relative group text-sm uppercase tracking-wide"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <button className="text-gray-200 hover:text-white transition p-2">
              <FiSearch className="w-5 h-5" />
            </button>

            {/* Language Switcher */}
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>

            {/* Cart Icon */}
            <Link to="/cart" className="relative p-2 hover:bg-[#0d5e49] rounded-full transition group">
              <FiShoppingCart className="w-5 h-5 text-gray-200 group-hover:text-white" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* User Menu / Login Button */}
            {user ? (
              <div className="hidden md:flex items-center space-x-4">
                <Link
                  to="/profile"
                  className="flex items-center space-x-2 text-gray-200 hover:text-white transition"
                >
                  <FiUser className="w-5 h-5" />
                  <span className="font-sans font-medium text-sm">{user.name}</span>
                </Link>
                {user.role === 'admin' && (
                  <Link
                    to="/admin/dashboard"
                    className="text-gray-200 hover:text-white font-sans font-medium text-sm transition"
                  >
                    {t('dashboard')}
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-[#0d5e49] rounded-full transition text-gray-200 hover:text-white"
                  title={t('logout')}
                >
                  <FiLogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-4">
                <Link
                  to="/login"
                  className="px-6 py-2 bg-[#8B0000] text-white rounded hover:bg-[#a00000] transition font-sans font-bold text-sm uppercase tracking-wider shadow-md"
                >
                  {t('login')} / {t('dashboard')}
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-[#0d5e49] rounded-full transition"
            >
              {mobileMenuOpen ? (
                <FiX className="w-6 h-6 text-white" />
              ) : (
                <FiMenu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#0d5e49] animate-slide-up bg-[#0a4d3c]">
            {/* Language Switcher Mobile */}
            <div className="mb-4 flex justify-center">
              <LanguageSwitcher />
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-4 text-gray-200 hover:text-white hover:bg-[#0d5e49] font-sans font-medium transition"
              >
                {link.name}
              </Link>
            ))}
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-4 text-gray-200 hover:text-white hover:bg-[#0d5e49] font-sans font-medium transition"
                >
                  {t('profile')}
                </Link>
                <Link
                  to="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-4 text-gray-200 hover:text-white hover:bg-[#0d5e49] font-sans font-medium transition"
                >
                  {t('myOrders')}
                </Link>
                {user.role === 'admin' && (
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 px-4 text-gray-200 hover:text-white hover:bg-[#0d5e49] font-sans font-medium transition"
                  >
                    {t('dashboard')}
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="block w-full text-left py-3 px-4 text-gray-200 hover:text-white hover:bg-[#0d5e49] font-sans font-medium transition"
                >
                  {t('logout')}
                </button>
              </>
            ) : (
              <div className="p-4">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-3 bg-[#8B0000] text-white rounded hover:bg-[#a00000] transition font-sans font-bold text-sm uppercase tracking-wider"
                >
                  {t('login')} / {t('dashboard')}
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
