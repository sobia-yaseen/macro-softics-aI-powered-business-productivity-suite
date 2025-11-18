import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const getCookie = (name: string): string | null => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
      return null;
    };

    if (getCookie('cookie-consent') === null) {
      setIsVisible(true);
    }
  }, []);

  const setConsentCookie = (value: string) => {
    const expires = new Date();
    expires.setFullYear(expires.getFullYear() + 1); // Set expiry for 1 year
    document.cookie = `cookie-consent=${value}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 transition-transform duration-500 animate-slide-in-right">
      <div className="max-w-md p-6 bg-white/80 backdrop-blur-lg rounded-lg shadow-2xl border border-zinc-200">
        <h3 className="text-lg font-semibold text-zinc-900 mb-2">We value your privacy</h3>
        <p className="text-sm text-zinc-600 mb-4">
          We use cookies to enhance your browsing experience and analyze our traffic. By clicking "Accept", you consent to our use of cookies. Read our{' '}
          <ReactRouterDOM.Link to="/privacy-policy" className="text-indigo-600 hover:underline font-medium">
            Privacy Policy
          </ReactRouterDOM.Link>
          .
        </p>
        <div className="flex items-center justify-end space-x-4">
          <button
            onClick={() => setConsentCookie('declined')}
            className="text-sm font-medium text-zinc-600 hover:text-indigo-600 transition-colors"
          >
            Decline
          </button>
          <button
            onClick={() => setConsentCookie('accepted')}
            className="px-5 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
          >
            Accept
          </button>
        </div>
      </div>
       <style>{`
        @keyframes slide-in-right {
            0% {
                transform: translateX(100%);
                opacity: 0;
            }
            100% {
                transform: translateX(0);
                opacity: 1;
            }
        }
        .animate-slide-in-right {
            animation: slide-in-right 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
        }
      `}</style>
    </div>
  );
};

export default CookieConsent;