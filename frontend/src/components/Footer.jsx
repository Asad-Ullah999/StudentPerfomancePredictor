import { BsGraphUp } from 'react-icons/bs';
import { FaGithub, FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BsGraphUp className="text-indigo-400 text-2xl" />
              <span className="text-xl font-bold text-white">StudentPredict</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              AI-powered student performance prediction using machine learning.
              Helping educators and students make data-driven decisions.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-indigo-400 transition-colors">Home</a></li>
              <li><a href="/predict" className="hover:text-indigo-400 transition-colors">Predict</a></li>
              <li><a href="/history" className="hover:text-indigo-400 transition-colors">History</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Tech Stack
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>React + Vite</li>
              <li>Python Flask</li>
              <li>Scikit-learn (Random Forest)</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} StudentPredict. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            Made with <FaHeart className="text-red-500" /> using AI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
