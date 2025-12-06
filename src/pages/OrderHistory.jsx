import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../redux/api/apiService';
import Spinner from '../components/common/Spinner';
import { FiBookOpen, FiClock, FiCheckCircle, FiPlayCircle } from 'react-icons/fi';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * MyCourses Page (formerly OrderHistory)
 * Display user's enrolled courses
 */
const OrderHistory = () => {
  const { t } = useLanguage();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/api/orders');
      setOrders(data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch enrollments');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">{t('myOrders')}</h1>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <FiBookOpen className="w-20 h-20 mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('noOrdersYet')}</h2>
            <p className="text-gray-600 mb-6">{t('startJourney')}</p>
            <Link to="/" className="inline-block px-6 py-3 bg-[#0a4d3c] text-white rounded-lg hover:bg-[#083b2e] transition font-medium">
              {t('browseProducts')}
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order._id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
                {/* Header */}
                <div className="bg-gray-50 px-6 py-4 border-b flex flex-wrap justify-between items-center gap-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Enrollment ID</p>
                    <p className="font-mono font-medium text-gray-900">
                      #{order._id.slice(-8).toUpperCase()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Date</p>
                    <p className="font-medium text-gray-900">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status === 'delivered' ? 'Active' : order.status}
                    </span>
                  </div>
                </div>

                {/* Courses */}
                <div className="p-6">
                  <div className="space-y-6">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        {/* Course Icon/Image Placeholder */}
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                           <FiBookOpen className="w-8 h-8 text-gray-400" />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-500">
                            Lifetime Access • Certificate Included
                          </p>
                        </div>

                        <div>
                           {order.status === 'delivered' || order.status === 'shipped' ? (
                             <button className="flex items-center gap-2 px-5 py-2.5 bg-[#0a4d3c] text-white rounded-lg hover:bg-[#083b2e] transition font-medium shadow-sm">
                               <FiPlayCircle className="w-5 h-5" />
                               Access Course
                             </button>
                           ) : (
                             <button disabled className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed font-medium">
                               <FiClock className="w-5 h-5" />
                               Pending Approval
                             </button>
                           )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
