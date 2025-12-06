import { useLanguage } from '../i18n/LanguageContext';
import { FiTarget, FiEye, FiCheckCircle } from 'react-icons/fi';

const About = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('aboutTitle')}</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('aboutDescription')}
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-[#0a4d3c]">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                <FiTarget className="w-6 h-6 text-[#0a4d3c]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{t('ourMission')}</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To empower students with the language skills and cultural understanding necessary to thrive in an increasingly interconnected world, specifically focusing on opportunities in China.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-[#fbbf24]">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
                <FiEye className="w-6 h-6 text-[#fbbf24]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{t('ourVision')}</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To be the premier destination for Chinese language education and career guidance, bridging the gap between talent and global opportunities.
            </p>
          </div>
        </div>

        {/* Values or Story */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why We Started</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Niche to China was born out of a passion for education and a recognition of the immense opportunities available in China for international students and professionals.
              </p>
              <ul className="space-y-4">
                {[
                  'Experienced Instructors',
                  'Comprehensive Curriculum',
                  'Career Guidance',
                  'Student Success Focus'
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <FiCheckCircle className="w-5 h-5 text-[#0a4d3c] mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="h-96 lg:h-auto bg-gray-200">
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Our Team" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
