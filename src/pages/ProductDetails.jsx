import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import Spinner from '../components/common/Spinner';
import { FiShare2, FiHeart, FiCheckCircle, FiPlayCircle, FiFileText, FiAward, FiUser, FiGlobe, FiClock, FiBookOpen } from 'react-icons/fi';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * ProductDetails Page - Academy Course Layout
 * Two-column layout with Course Info, Accordions, and Sidebar
 */
const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedProduct: product, loading, error } = useSelector((state) => state.products);
  const { user } = useSelector((state) => state.auth);
  const { t, language } = useLanguage();

  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-red-600">Error loading course</h2>
        <p className="text-gray-600">{error || 'Course not found'}</p>
        <Link to="/academy" className="text-blue-600 hover:underline mt-4 block">
          Back to Courses
        </Link>
      </div>
    );
  }

  // Parse bilingual content
  let displayName = product.name;
  let displayDescription = product.description;
  
  try {
    const nameObj = JSON.parse(product.name);
    displayName = nameObj[language] || nameObj['en'] || product.name;
    const descObj = JSON.parse(product.description);
    displayDescription = descObj[language] || descObj['en'] || product.description;
  } catch (e) {
    // Fallback if not JSON
  }

  // Extract metadata from materials
  let rating = 5;
  let duration = '3 Months';
  let level = 'Beginner';
  let certificate = 'Yes';
  
  if (product.materials) {
    product.materials.forEach(m => {
      if (m.startsWith('Rating:')) rating = m.split(':')[1].trim();
      if (m.startsWith('Duration:')) duration = m.split(':')[1].trim();
      if (m.startsWith('Level:')) level = m.split(':')[1].trim();
      if (m.startsWith('Certificate:')) certificate = m.split(':')[1].trim();
    });
  }

  const handleAddToCart = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    dispatch(addToCart({ productId: product._id, quantity: 1 }));
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{displayName}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
              {product.category === 'other' ? 'Live Class' : product.category}
            </span>
            <div className="flex items-center gap-4 ml-auto">
              <button className="flex items-center gap-1 hover:text-[#0a4d3c] transition">
                <FiHeart /> {t('wishlist')}
              </button>
              <button className="flex items-center gap-1 hover:text-[#0a4d3c] transition">
                <FiShare2 /> {t('share')}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Hero Image/Video */}
            <div className="bg-white rounded-xl overflow-hidden shadow-md">
              <div className="relative aspect-video">
                <img 
                  src={product.images?.[0] || '/placeholder-course.jpg'} 
                  alt={displayName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group cursor-pointer">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FiPlayCircle className="w-8 h-8 text-[#0a4d3c] ml-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion Sections */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              {/* Tabs Header */}
              <div className="flex border-b border-gray-200 overflow-x-auto">
                <button 
                  onClick={() => setActiveTab('description')}
                  className={`px-6 py-4 font-bold text-sm sm:text-base whitespace-nowrap transition-colors ${activeTab === 'description' ? 'bg-[#0a4d3c] text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <FiFileText className="inline mr-2" /> {t('courseDescription')}
                </button>
                <button 
                  onClick={() => setActiveTab('learning')}
                  className={`px-6 py-4 font-bold text-sm sm:text-base whitespace-nowrap transition-colors ${activeTab === 'learning' ? 'bg-[#0a4d3c] text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <FiCheckCircle className="inline mr-2" /> {t('whatYouWillLearn')}
                </button>
                <button 
                  onClick={() => setActiveTab('materials')}
                  className={`px-6 py-4 font-bold text-sm sm:text-base whitespace-nowrap transition-colors ${activeTab === 'materials' ? 'bg-[#0a4d3c] text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <FiBookOpen className="inline mr-2" /> {t('freeMaterials')}
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-6 sm:p-8">
                {activeTab === 'description' && (
                  <div className="prose max-w-none text-gray-700">
                    <p className="whitespace-pre-line leading-relaxed">{displayDescription}</p>
                  </div>
                )}

                {activeTab === 'learning' && (
                  <div className="space-y-4">
                    {[
                      'Basic Chinese Vocabulary & Grammar',
                      'Daily Conversation Skills',
                      'Chinese Culture & Etiquette',
                      'HSK 1 Preparation'
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <FiCheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'materials' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { title: 'Course PDF', icon: '📄' },
                      { title: 'Audio Files', icon: '🎧' },
                      { title: 'Practice Sheets', icon: '📝' }
                    ].map((item, idx) => (
                      <div key={idx} className="border border-gray-200 rounded-lg p-4 text-center hover:shadow-md transition">
                        <div className="text-3xl mb-2">{item.icon}</div>
                        <div className="font-medium text-gray-800">{item.title}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            
            {/* Price Card */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-lg font-bold text-[#0a4d3c] mb-4 border-b border-gray-100 pb-2">{t('courseFee')}</h3>
              <div className="text-center mb-6">
                 <span className="text-4xl font-bold text-gray-900">৳{product.basePrice}</span>
              </div>
              <button 
                onClick={handleAddToCart}
                className="w-full bg-white border-2 border-[#0a4d3c] text-[#0a4d3c] font-bold py-3 rounded-lg hover:bg-[#0a4d3c] hover:text-white transition-all mb-4"
              >
                {t('viewCart')}
              </button>
              
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="flex items-center gap-2"><FiGlobe /> {t('level')}</span>
                  <span className="font-medium text-gray-900">{level}</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="flex items-center gap-2"><FiAward /> {t('certificate')}</span>
                  <span className="font-medium text-gray-900">{t('certificateOfCompletion')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center gap-2"><FiClock /> {t('duration')}</span>
                  <span className="font-medium text-gray-900">{duration}</span>
                </div>
              </div>
            </div>

            {/* Instructor Profile */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-lg font-bold text-[#0a4d3c] mb-4 border-b border-gray-100 pb-2">{t('courseInstructor')}</h3>
              <div className="text-center">
                <div className="w-24 h-24 mx-auto bg-gray-200 rounded-full mb-4 overflow-hidden border-4 border-white shadow-sm">
                  <img src="/assets/moshiur.png" alt="Moshiur Rahman Mahmud" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-gray-900 text-lg">Moshiur Rahman Mahmud</h4>
                <p className="text-xs text-gray-500 mb-4">CEO & Lead Instructor</p>
                <p className="text-sm text-gray-600 leading-relaxed text-left">
                  Over 8+ years of experience in Chinese language and community work. Dedicated to helping you build your career in China.
                </p>
              </div>
            </div>

            {/* Prerequisites */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-lg font-bold text-[#0a4d3c] mb-4 border-b border-gray-100 pb-2">{t('prerequisites')}</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#fbbf24] mt-1">⚡</span>
                  <span>Smartphone / Laptop with Good Speed Internet</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#fbbf24] mt-1">⚡</span>
                  <span>Regular Practice (30-60 mins daily)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#fbbf24] mt-1">⚡</span>
                  <span>Class Attendance Mandatory</span>
                </li>
              </ul>
            </div>

            {/* Target Audience */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-lg font-bold text-[#0a4d3c] mb-4 border-b border-gray-100 pb-2">{t('whoIsThisCourseFor')}</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">✈️</span>
                  <span>Students planning to study in China</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">💼</span>
                  <span>Business Owners & Entrepreneurs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">🌏</span>
                  <span>Travel Enthusiasts</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
