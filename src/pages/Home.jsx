import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/productSlice';
import { FiBookOpen, FiUsers, FiAward, FiArrowRight, FiCheckCircle, FiGlobe } from 'react-icons/fi';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Home Page - Niche to China Academy Landing Page
 * Academy theme with featured courses - Bilingual
 */
const Home = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.products);
  const { t, language } = useLanguage();

  useEffect(() => {
    // Fetch courses (category: 'other')
    dispatch(fetchProducts({ category: 'other', limit: 3 }));
  }, [dispatch]);

  const featuredCourses = products.filter(p => p.category === 'other').slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a4d3c] text-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/assets/pattern.png')] bg-repeat"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left animate-fade-in">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
                <FiAward className="w-4 h-4 text-[#fbbf24]" />
                <span className="text-sm font-medium text-[#fbbf24]">{t('heroBadge')}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                {t('heroTitle')} <span className="text-[#fbbf24]">{t('heroSubtitle')}</span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {t('heroDescription')}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/academy">
                  <button className="px-8 py-4 bg-[#fbbf24] text-[#0a4d3c] rounded-lg font-bold text-lg shadow-lg hover:bg-[#f59e0b] transition-all flex items-center justify-center space-x-2 w-full sm:w-auto">
                    <span>{t('exploreCourses')}</span>
                    <FiArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                <Link to="/contact">
                  <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white/10 transition-all w-full sm:w-auto">
                    {t('contactUs')}
                  </button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 border-t border-white/10 pt-8">
                <div>
                  <div className="text-3xl font-bold text-white mb-1">500+</div>
                  <div className="text-sm text-gray-400">{t('studentsCount')}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">20+</div>
                  <div className="text-sm text-gray-400">{t('instructorsCount')}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">15+</div>
                  <div className="text-sm text-gray-400">{t('coursesCount')}</div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative hidden lg:block animate-fade-in delay-200">
              <div className="relative z-10 bg-white rounded-2xl p-4 shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1528747045269-390fe33c19f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Learning Chinese"
                  className="w-full h-[500px] object-cover rounded-xl"
                />
                
                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center space-x-4 animate-bounce-slow">
                  <div className="bg-green-100 p-3 rounded-full">
                    <FiCheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">HSK Certified</p>
                    <p className="text-xs text-gray-500">Curriculum</p>
                  </div>
                </div>
              </div>
              
              {/* Decorative Blob */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#fbbf24]/20 blur-3xl -z-10 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t('whyChooseUs')}</h2>
            <p className="text-xl text-gray-600">{t('expertGuidance')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <FiUsers className="w-8 h-8" />,
                title: t('expertInstructors'),
                desc: t('expertInstructorsDesc'),
                color: 'bg-blue-100 text-blue-600'
              },
              {
                icon: <FiGlobe className="w-8 h-8" />,
                title: t('liveClasses'),
                desc: t('liveClassesDesc'),
                color: 'bg-green-100 text-green-600'
              },
              {
                icon: <FiAward className="w-8 h-8" />,
                title: t('certification'),
                desc: t('certificationDesc'),
                color: 'bg-purple-100 text-purple-600'
              },
              {
                icon: <FiBookOpen className="w-8 h-8" />,
                title: t('careerSupport'),
                desc: t('careerSupportDesc'),
                color: 'bg-orange-100 text-orange-600'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className={`w-16 h-16 ${feature.color} rounded-lg flex items-center justify-center mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('featuredCourses')}</h2>
              <p className="text-gray-600">{t('handpickedCourses')}</p>
            </div>
            <Link to="/academy" className="hidden sm:flex items-center text-[#0a4d3c] font-semibold hover:text-[#0a4d3c]/80">
              {t('viewAllCourses')} <FiArrowRight className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCourses.length > 0 ? (
              featuredCourses.map((course) => {
                let displayName = course.name;
                let displayDesc = course.description;
                let rating = 5;
                let duration = '3 Months';

                try {
                  const nameObj = JSON.parse(course.name);
                  displayName = nameObj[language] || nameObj['en'] || course.name;
                  const descObj = JSON.parse(course.description);
                  displayDesc = descObj[language] || descObj['en'] || course.description;
                } catch (e) {}

                if (course.materials) {
                  course.materials.forEach(m => {
                    if (m.startsWith('Rating:')) rating = m.split(':')[1].trim();
                    if (m.startsWith('Duration:')) duration = m.split(':')[1].trim();
                  });
                }

                return (
                  <div key={course._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={course.images?.[0] || '/placeholder-course.jpg'} 
                        alt={displayName}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#0a4d3c]">
                        {course.category}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center mb-2 text-sm text-gray-500">
                        <span className="flex items-center"><FiUsers className="mr-1" /> 50+ Students</span>
                        <span className="mx-2">•</span>
                        <span className="flex items-center"><FiAward className="mr-1" /> {rating}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{displayName}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{displayDesc}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="text-2xl font-bold text-[#0a4d3c]">৳{course.basePrice}</span>
                        <Link to={`/products/${course._id}`}>
                          <button className="text-[#0a4d3c] font-semibold hover:underline">
                            {t('viewDetails')}
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-3 text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                <p className="text-gray-500">{t('noProductsFound')}</p>
              </div>
            )}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Link to="/academy" className="inline-flex items-center text-[#0a4d3c] font-semibold hover:text-[#0a4d3c]/80">
              {t('viewAllCourses')} <FiArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0a4d3c] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/pattern.png')] opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            {t('unlockPotential')}
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            {t('startJourney')}
          </p>
          <Link to="/academy">
            <button className="px-10 py-5 bg-[#fbbf24] text-[#0a4d3c] rounded-lg font-bold text-xl shadow-lg hover:bg-[#f59e0b] transition-all hover:scale-105">
              {t('startLearning')}
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
