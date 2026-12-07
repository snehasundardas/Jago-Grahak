import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { AuthApi } from '../api';

export default function ForgotPassword() {
  const [identifier, setIdentifier] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { isDark } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await AuthApi.forgotPassword({ identifier });
      setMessage('Password reset email sent if account exists');
    } catch (err) {
      setError('Failed to send reset email');
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-12">
      <div className={`w-full max-w-md rounded-3xl shadow-2xl p-8 border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-float">
            <span className="text-4xl">🔐</span>
          </div>
          <h2 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-gray-800'}`}>Forgot Password</h2>
          <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Enter your username or email to reset</p>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-xl text-green-700 dark:text-green-300 text-sm">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Username or Email
            </label>
            <input
              className={`w-full px-5 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all ${
                isDark
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-orange-500/20'
                  : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:border-orange-500 focus:ring-orange-100'
              }`}
              placeholder="Enter username or email"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />
          </div>

          <button
            className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold py-4 rounded-xl hover:scale-[1.02] transition-all shadow-lg hover:shadow-xl"
            type="submit"
          >
            Send Reset Email
          </button>
        </form>

        <div className="mt-8 text-center">
          <Link
            to="/login"
            className={`text-sm font-semibold ${isDark ? 'text-orange-400 hover:text-orange-300' : 'text-orange-600 hover:text-orange-700'}`}
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
