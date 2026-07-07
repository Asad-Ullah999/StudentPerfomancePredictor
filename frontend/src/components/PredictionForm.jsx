import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import { HiUser, HiBookOpen, HiClipboardCheck, HiAcademicCap, HiPuzzle, HiMoon } from 'react-icons/hi';
import ResultCard from './ResultCard';

const API_URL = 'http://localhost:5000';

const PredictionForm = () => {
  const [formData, setFormData] = useState({
    student_name: '',
    study_hours_per_day: '',
    attendance_percentage: '',
    previous_exam_score: '',
    assignment_score: '',
    quiz_score: '',
    sleep_hours: '',
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const fields = [
    { name: 'student_name', label: 'Student Name', icon: <HiUser />, type: 'text', placeholder: 'Enter student name' },
    { name: 'study_hours_per_day', label: 'Study Hours/Day', icon: <HiBookOpen />, type: 'number', placeholder: '0 - 24', min: 0, max: 24 },
    { name: 'attendance_percentage', label: 'Attendance %', icon: <HiClipboardCheck />, type: 'number', placeholder: '0 - 100', min: 0, max: 100 },
    { name: 'previous_exam_score', label: 'Previous Exam Score', icon: <HiAcademicCap />, type: 'number', placeholder: '0 - 100', min: 0, max: 100 },
    { name: 'assignment_score', label: 'Assignment Score', icon: <HiClipboardCheck />, type: 'number', placeholder: '0 - 100', min: 0, max: 100 },
    { name: 'quiz_score', label: 'Quiz Score', icon: <HiPuzzle />, type: 'number', placeholder: '0 - 100', min: 0, max: 100 },
    { name: 'sleep_hours', label: 'Sleep Hours/Day', icon: <HiMoon />, type: 'number', placeholder: '0 - 24', min: 0, max: 24 },
  ];

  const validate = () => {
    const newErrors = {};
    if (!formData.student_name.trim()) {
      newErrors.student_name = 'Student name is required';
    }
    const numericFields = fields.filter(f => f.type === 'number');
    numericFields.forEach(({ name, min, max, label }) => {
      const val = formData[name];
      if (val === '' || val === undefined) {
        newErrors[name] = `${label} is required`;
      } else if (isNaN(Number(val))) {
        newErrors[name] = `${label} must be a number`;
      } else if (Number(val) < min || Number(val) > max) {
        newErrors[name] = `${label} must be between ${min} and ${max}`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const payload = { ...formData };
      fields.filter(f => f.type === 'number').forEach(({ name }) => {
        payload[name] = parseFloat(payload[name]);
      });

      const response = await axios.post(`${API_URL}/predict`, payload);

      if (response.data.success) {
        setResult(response.data);
        toast.success(`Prediction: ${response.data.predicted_percentage}% - ${response.data.performance_category}`);

        const history = JSON.parse(localStorage.getItem('predictionHistory') || '[]');
        history.unshift({
          ...response.data,
          timestamp: new Date().toISOString(),
        });
        if (history.length > 50) history.pop();
        localStorage.setItem('predictionHistory', JSON.stringify(history));
      }
    } catch (error) {
      const msg = error.response?.data?.error || error.response?.data?.details?.join(', ') || 'Prediction failed. Is the backend running?';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      student_name: '',
      study_hours_per_day: '',
      attendance_percentage: '',
      previous_exam_score: '',
      assignment_score: '',
      quiz_score: '',
      sleep_hours: '',
    });
    setResult(null);
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Predict Student Performance
          </h1>
          <p className="mt-3 text-gray-600 text-lg">
            Enter student data below to get an AI-powered performance prediction
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {fields.map((field) => (
              <div key={field.name} className={field.name === 'student_name' ? 'sm:col-span-2' : ''}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {field.label}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                    {field.icon}
                  </span>
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    min={field.min}
                    max={field.max}
                    step={field.type === 'number' ? '0.1' : undefined}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${
                      errors[field.name]
                        ? 'border-red-400 focus:ring-red-500 focus:border-red-500'
                        : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'
                    } focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors`}
                  />
                </div>
                {errors[field.name] && (
                  <p className="mt-1 text-sm text-red-500">{errors[field.name]}</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Predicting...
                </span>
              ) : (
                'Predict Performance'
              )}
            </button>
          </div>
        </motion.form>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8"
          >
            <ResultCard result={result} />
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default PredictionForm;
