import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCart } from '../redux/slices/cartSlice';
import { FiTrash2, FiShoppingCart, FiArrowRight } from 'react-icons/fi';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Cart Page - Course Selection
 * Simplified for course enrollment
 */
const Cart = () => {
  const { t } = useLanguage();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, total } = useSelector((state) => state.cart);

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId));
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">{t('shoppingCart')}</h1>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <FiShoppingCart className="w-20 h-20 mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('yourCartIsEmpty')}</h2>
            <p className="text-gray-600 mb-6">{t('addSomeProducts')}</p>
            <Link to="/" className="inline-block px-6 py-3 bg-[#0a4d3c] text-white rounded-lg hover:bg-[#083b2e] transition font-medium">
              {t('browseProducts')}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item._id} className="bg-white rounded-xl shadow-md p-6 flex items-center gap-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                    <img
                      src={item.product.images?.[0] || '/placeholder-course.jpg'}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">{item.product.name}</h3>
                    <p className="text-[#0a4d3c] font-bold">৳{item.product.basePrice}</p>
                  </div>

                  <button
                    onClick={() => handleRemove(item.product._id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition"
                    title={t('removeItem')}
                  >
                    <FiTrash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">{t('orderSummary')}</h2>
                
                <div className="space-y-3 text-gray-600 mb-6">
                  <div className="flex justify-between">
                    <span>{t('subtotal')}</span>
                    <span className="font-medium">৳{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('tax')}</span>
                    <span className="font-medium">৳0.00</span>
                  </div>
                </div>

                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between text-xl font-bold text-gray-900">
                    <span>{t('total')}</span>
                    <span>৳{total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-[#0a4d3c] text-white py-3 rounded-lg font-bold hover:bg-[#083b2e] transition shadow-lg shadow-green-900/20"
                >
                  {t('proceedToCheckout')}
                </button>

                <Link to="/" className="block text-center text-gray-500 hover:text-[#0a4d3c] mt-4 text-sm font-medium">
                  {t('continueShopping')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
