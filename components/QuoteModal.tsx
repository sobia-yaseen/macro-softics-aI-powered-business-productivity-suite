
import React from 'react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  quote: string;
  author: string;
}

const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, quote, author }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="relative bg-white rounded-lg shadow-xl max-w-lg w-full m-4 p-8 border border-zinc-200"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 transition-colors"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <blockquote className="text-center">
          <p className="text-xl italic text-zinc-700">
            "{quote}"
          </p>
          <footer className="mt-4 text-md font-semibold text-zinc-900">
            - {author}
          </footer>
        </blockquote>
      </div>
       <style>{`
        .fixed {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
       `}</style>
    </div>
  );
};

export default QuoteModal;