import { useLanguage } from '../i18n/LanguageContext';
import { FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi';

const Insights = () => {
  const { t } = useLanguage();

  const posts = [
    {
      id: 1,
      title: 'Top 5 Reasons to Learn Chinese in 2024',
      excerpt: 'Discover why Mandarin is becoming one of the most important languages for global business and culture.',
      date: 'Dec 15, 2023',
      author: 'Admin',
      image: 'https://images.unsplash.com/photo-1515169273894-7e876dcf13da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      title: 'Scholarship Opportunities in China',
      excerpt: 'A comprehensive guide to applying for CSC and university scholarships for international students.',
      date: 'Dec 10, 2023',
      author: 'Education Team',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      title: 'Success Story: From Beginner to HSK 4',
      excerpt: 'Meet Sarah, one of our students who mastered HSK 4 in just 6 months with our intensive program.',
      date: 'Dec 05, 2023',
      author: 'Student Spotlight',
      image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('insights')}</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest news, tips, and success stories from Niche to China.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center text-xs text-gray-500 mb-3 space-x-4">
                  <span className="flex items-center"><FiCalendar className="mr-1" /> {post.date}</span>
                  <span className="flex items-center"><FiUser className="mr-1" /> {post.author}</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0a4d3c] transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                  {post.excerpt}
                </p>
                <button className="text-[#0a4d3c] font-semibold text-sm flex items-center hover:underline">
                  Read More <FiArrowRight className="ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Insights;
