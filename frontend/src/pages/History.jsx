import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiTrash, HiDownload, HiClock, HiChevronLeft } from 'react-icons/hi';
import { jsPDF } from 'jspdf';
import toast from 'react-hot-toast';

const categoryColors = {
  Excellent: 'bg-emerald-100 text-emerald-700',
  Good: 'bg-blue-100 text-blue-700',
  Average: 'bg-amber-100 text-amber-700',
  Poor: 'bg-red-100 text-red-700',
};

const History = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('predictionHistory') || '[]');
    setHistory(stored);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem('predictionHistory');
    setHistory([]);
    toast.success('History cleared');
  };

  const downloadSinglePDF = (item) => {
    try {
      const doc = new jsPDF();
      doc.setFontSize(22);
      doc.setTextColor(79, 70, 229);
      doc.text('Student Performance Report', 105, 25, { align: 'center' });
      doc.setDrawColor(79, 70, 229);
      doc.setLineWidth(0.5);
      doc.line(20, 32, 190, 32);
      doc.setFontSize(14);
      doc.setTextColor(55, 65, 81);
      doc.text(`Student Name: ${item.student_name}`, 20, 45);
      doc.text(`Date: ${new Date(item.timestamp).toLocaleDateString()}`, 20, 55);
      doc.setFontSize(28);
      doc.setTextColor(79, 70, 229);
      doc.text(`${item.predicted_percentage}%`, 105, 80, { align: 'center' });
      doc.setFontSize(16);
      doc.setTextColor(55, 65, 81);
      doc.text(`Category: ${item.performance_category}`, 105, 95, { align: 'center' });
      doc.save(`student_report_${item.student_name.replace(/\s+/g, '_')}.pdf`);
      toast.success('PDF downloaded!');
    } catch {
      toast.error('Failed to generate PDF');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Prediction History</h1>
            <p className="mt-1 text-gray-600">{history.length} predictions saved</p>
          </div>
          <div className="flex gap-2">
            <Link
              to="/predict"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors"
            >
              <HiChevronLeft className="w-4 h-4" />
              New Prediction
            </Link>
            {history.length > 0 && (
              <button
                onClick={clearHistory}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-700 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
              >
                <HiTrash className="w-4 h-4" />
                Clear All
              </button>
            )}
          </div>
        </motion.div>

        {history.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <HiClock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-500 mb-2">No Predictions Yet</h3>
            <p className="text-gray-400 mb-6">Make your first prediction to see it here.</p>
            <Link
              to="/predict"
              className="inline-flex items-center px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              Start Predicting
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {history.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
                      <span className="text-lg font-bold text-indigo-700">
                        {item.predicted_percentage}%
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.student_name}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${categoryColors[item.performance_category] || 'bg-gray-100 text-gray-700'}`}>
                          {item.performance_category}
                        </span>
                        <span className="text-xs text-gray-400">
                          {new Date(item.timestamp).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => downloadSinglePDF(item)}
                    className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    title="Download PDF"
                  >
                    <HiDownload className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
