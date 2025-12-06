import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin, FiGlobe } from 'react-icons/fi';
import { useLanguage } from '../../i18n/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a4d3c] text-white pt-16 pb-8 border-t border-[#0d5e49]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/20">
                <FiGlobe className="w-6 h-6 text-[#fbbf24]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-display font-bold text-white tracking-wide leading-none">
                  Your <span className="text-[#fbbf24]">China</span>
                </span>
                <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-medium">
                  Academy
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {t('academyDescription')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#fbbf24] hover:text-[#0a4d3c] transition-all duration-300">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#fbbf24] hover:text-[#0a4d3c] transition-all duration-300">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#fbbf24] hover:text-[#0a4d3c] transition-all duration-300">
                <FiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              {t('quickLinks')}
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-[#fbbf24]"></span>
            </h3>
            <ul className="space-y-3">
              {[
                { name: t('home'), path: '/' },
                { name: t('ourCourses'), path: '/academy' },
                { name: t('aboutUs'), path: '/about' },
                { name: t('insights'), path: '/insights' },
                { name: t('contactUs'), path: '/contact' }
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-[#fbbf24] transition-colors text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-[#fbbf24] mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              {t('contactUs')}
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-[#fbbf24]"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400 text-sm">
                <FiMapPin className="w-5 h-5 text-[#fbbf24] flex-shrink-0 mt-0.5" />
                <span>House #12, Road #5, Dhanmondi, Dhaka-1209, Bangladesh</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <FiPhone className="w-5 h-5 text-[#fbbf24] flex-shrink-0" />
                <span>+880 1712 345 678</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <FiMail className="w-5 h-5 text-[#fbbf24] flex-shrink-0" />
                <span>info@yourchina.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter (Optional - can be replaced or removed) */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Newsletter
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-[#fbbf24]"></span>
            </h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe to get latest updates and offers.</p>
            <form className="space-y-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-[#fbbf24] text-white text-sm"
              />
              <button className="w-full bg-[#fbbf24] text-[#0a4d3c] font-bold py-2 rounded hover:bg-yellow-400 transition text-sm">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            &copy; {currentYear} {t('copyright')}
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <Link to="/privacy" className="hover:text-[#fbbf24] transition">{t('privacyPolicy')}</Link>
            <Link to="/terms" className="hover:text-[#fbbf24] transition">{t('termsOfService')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
