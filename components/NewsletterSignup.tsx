
import React, { useState } from 'react';

const NewsletterSignup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setMessage('');

    // Simulate an API call
    setTimeout(() => {
      // In a real app, you would handle the response from your API
      setStatus('success');
      setMessage('Thank you for subscribing! Please check your inbox to confirm.');
      setEmail('');
    }, 1500);
  };

  return (
    <div className="bg-zinc-100 rounded-lg p-8 md:p-12 text-center border border-zinc-200">
      <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">Stay Ahead of the Curve</h2>
      <p className="mt-4 text-zinc-600 max-w-2xl mx-auto">
        Join our newsletter to get the latest updates on new tools, features, and productivity tips delivered straight to your inbox.
      </p>
      
      <form onSubmit={handleSubmit} className="mt-8 max-w-lg mx-auto">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address"
            className="flex-grow p-3 border border-zinc-300 rounded-md bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            disabled={status === 'submitting'}
          />
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-zinc-400 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
          >
            {status === 'submitting' ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Subscribing...
              </>
            ) : (
              'Subscribe'
            )}
          </button>
        </div>
        {status === 'success' && (
          <p className="mt-4 text-emerald-600">{message}</p>
        )}
        {status === 'error' && (
          <p className="mt-4 text-red-500">{message}</p>
        )}
      </form>
    </div>
  );
};

export default NewsletterSignup;