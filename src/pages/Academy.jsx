import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../redux/slices/productSlice';
import { useLanguage } from '../i18n/LanguageContext';
import Spinner from '../components/common/Spinner';
import { FiStar, FiClock, FiBookOpen, FiAward } from 'react-icons/fi';

/**
 * Academy Page
 * Displays the list of courses with bilingual support
 */
const Academy = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);
  const { t, language } = useLanguage();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // Fetch products with category 'other' which we are using for courses
    dispatch(fetchProducts({ category: 'other' }));
  }, [dispatch]);

  useEffect(() => {
    if (products) {
      // Filter products that are actually courses (category 'other')
      // and process their bilingual data
      const processedCourses = products
        .filter(p => p.category === 'other')
        .map(course => {
          let name = course.name;
          let description = course.description;
          let rating = 5;
          let duration = '3 Months';

          // Try to parse JSON for bilingual name
          try {
            const nameObj = JSON.parse(course.name);
            name = nameObj[language] || nameObj['en'] || course.name;
          } catch (e) {
            // Not JSON, use as is
          }

          // Try to parse JSON for bilingual description
          try {
            const descObj = JSON.parse(course.description);
            description = descObj[language] || descObj['en'] || course.description;
          } catch (e) {
            // Not JSON, use as is
          }

          // Parse metadata from materials array if available
          if (course.materials && course.materials.length > 0) {
            course.materials.forEach(item => {
              if (item.startsWith('Rating:')) {
                rating = parseFloat(item.split(':')[1].trim());
              } else if (item.startsWith('Duration:')) {
                duration = item.split(':')[1].trim();
              }
            });
          }

          return {
            ...course,
            displayName: name,
            displayDescription: description,
            rating,
            duration
          };
        });
      setCourses(processedCourses);
    }
  }, [products, language]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('ourCourses')}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('startJourney')}
          </p>
        </div>
      </div>

      {/* Course List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        ) : courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div key={course._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
                {/* Course Thumbnail */}
                <div className="relative h-48 overflow-hidden group">
                  <img
                    src={course.images?.[0] || '/placeholder-course.jpg'}
                    alt={course.displayName}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary-700 shadow-sm flex items-center">
                    <FiClock className="mr-1" /> {course.duration}
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6 flex-grow flex flex-col">
                  {/* Rating */}
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(course.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-500">({course.rating})</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {course.displayName}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                    {course.displayDescription}
                  </p>

                  {/* Footer: Price & Action */}
                  <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                    <div className="text-2xl font-bold text-primary-700">
                      {course.basePrice.toLocaleString()} {t('priceTaka')}
                    </div>
                    <Link
                      to={`/products/${course._id}`}
                      className="px-4 py-2 bg-[#8B0000] text-white rounded-lg hover:bg-[#a00000] transition font-medium text-sm shadow-md"
                    >
                      {t('viewCart')}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <FiBookOpen className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">No courses available yet</h3>
            <p className="mt-2 text-gray-500">Check back soon for new courses!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Academy;
