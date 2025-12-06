import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../redux/api/apiService';
import { clearCart } from '../redux/slices/cartSlice';
import { useLanguage } from '../i18n/LanguageContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Spinner from '../components/common/Spinner';

/**
 * Checkout Page - Course Enrollment
 * Simplified for digital course enrollment
 */
const Checkout = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [studentInfo, setStudentInfo] = useState({
    fullName: user?.name || '',
    phone: '',
    email: user?.email || '',
    address: 'Digital Access', // Placeholder for backend requirement
    city: 'Dhaka', // Placeholder
    postalCode: '1000', // Placeholder
    country: 'Bangladesh',
  });

  const handleChange = (e) => {
    setStudentInfo({
      ...studentInfo,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const orderData = {
        items: items.map(item => ({
          product: item.product._id,
          quantity: item.quantity,
          // Legacy fields
          size: item.size,
          color: item.color,
          material: item.material,
          customDesign: item.customDesign,
        })),
        shippingAddress: studentInfo, // Mapping student info to shipping address for backend compatibility
        deliveryCharge: 0,
        paymentMethod: 'Online Payment', // Changed from COD
      };

      const { data } = await api.post('/api/orders', orderData);
      
      // Clear cart after successful order
      dispatch(clearCart());
      
      // Navigate to My Courses (Order History)
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to enroll');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">{t('checkout')}</h1>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Student Info Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('shippingInformation')}</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label={t('fullName')}
                  name="fullName"
                  value={studentInfo.fullName}
                  onChange={handleChange}
                  required
                />

                <Input
                  label={t('emailAddress')}
                  name="email"
                  type="email"
                  value={studentInfo.email}
                  onChange={handleChange}
                  required
                  disabled // Email usually shouldn't change during checkout if logged in
                />

                <Input
                  label={t('phoneNumber')}
                  name="phone"
                  type="tel"
                  value={studentInfo.phone}
                  onChange={handleChange}
                  placeholder="01XXXXXXXXX"
                  required
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={loading}
                  className="mt-6 bg-[#0a4d3c] hover:bg-[#083b2e]"
                >
                  {t('placeOrder')}
                </Button>
              </form>
            </div>

            {/* Payment Info */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="font-semibold text-green-900 mb-2">💳 Payment</h3>
              <p className="text-green-800 text-sm">
                You will be redirected to the payment gateway to complete your enrollment securely.
              </p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('orderSummary')}</h2>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item._id} className="flex justify-between text-sm">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{item.product.name}</p>
                      <p className="text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium text-gray-900">
                      ৳{(item.product.basePrice * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>{t('subtotal')}</span>
                  <span className="font-medium">৳{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
                  <span>{t('total')}</span>
                  <span>৳{total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{t('paymentMethod')}:</span>
                  <span className="font-semibold text-[#0a4d3c]">Online Payment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
