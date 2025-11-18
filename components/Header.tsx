import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { title: 'Image Optimizer', path: '/image-optimizer' },
    { title: 'CSV Splitter', path: '/split-csv' },
    { title: 'Code Diff Checker', path: '/code-diff-checker' },
    { title: 'Invoice Generator', path: '/invoice-generator' },
    { title: 'Expense Management', path: '/expense-management' },
  ];

  return (
    <>
      <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 border-b border-zinc-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <ReactRouterDOM.Link to="/" className="flex items-center space-x-2" title="Return to Homepage">
              <svg className="h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
              </svg>
              <span className="text-xl font-bold text-zinc-900">MacroSoftics</span>
            </ReactRouterDOM.Link>
            
            <nav className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <ReactRouterDOM.NavLink
                  key={link.path}
                  to={link.path}
                  title={`Go to the ${link.title} page`}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-indigo-600'
                        : 'text-zinc-600 hover:text-indigo-600'
                    }`
                  }
                >
                  {link.title}
                </ReactRouterDOM.NavLink>
              ))}
            </nav>

            <div className="flex items-center space-x-4">
              <div className="md:hidden">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="p-2 rounded-md text-zinc-500 hover:bg-zinc-100"
                  aria-label="Open menu"
                  title={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                >
                  <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`fixed inset-0 top-16 bg-black/50 z-30 transition-opacity duration-300 ease-in-out md:hidden ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Menu Sidebar */}
      <div className={`fixed top-16 left-0 h-[calc(100%-4rem)] w-4/5 max-w-sm bg-white shadow-xl z-40 transform transition-transform duration-300 ease-in-out md:hidden ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 flex flex-col h-full">
            <nav className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                    <ReactRouterDOM.NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    title={`Go to the ${link.title} page`}
                    className={({ isActive }) =>
                        `px-3 py-2 rounded-md text-base font-medium ${
                        isActive
                            ? 'bg-indigo-50 text-indigo-700'
                            : 'text-zinc-600 hover:bg-zinc-100'
                        }`
                    }
                    >
                    {link.title}
                    </ReactRouterDOM.NavLink>
                ))}
            </nav>
        </div>
      </div>
    </>
  );
};

export default Header;