
import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { TwitterIcon } from './icons/TwitterIcon';
import { GithubIcon } from './icons/GithubIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const toolLinks = [
    { title: 'AI Image Optimizer', path: '/image-optimizer' },
    { title: 'CSV Splitter', path: '/split-csv' },
    { title: 'Code Diff Checker', path: '/code-diff-checker' },
    { title: 'Invoice Generator', path: '/invoice-generator' },
    { title: 'Expense Management', path: '/expense-management' },
  ];

  const companyLinks = [
    { title: 'About Us', path: '/about' },
    { title: 'Contact Us', path: '/contact' },
  ];

  const legalLinks = [
    { title: 'Privacy Policy', path: '/privacy-policy' },
    { title: 'Terms & Conditions', path: '/terms-and-conditions' },
  ];

  const socialLinks = [
    { title: 'Twitter', icon: TwitterIcon, path: 'https://twitter.com' },
    { title: 'GitHub', icon: GithubIcon, path: 'https://github.com' },
    { title: 'LinkedIn', icon: LinkedInIcon, path: 'https://linkedin.com' },
  ]

  return (
    <footer className="bg-zinc-100 border-t border-zinc-200">
      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Column */}
          <div className="md:col-span-2 lg:col-span-1">
            <ReactRouterDOM.Link to="/" className="flex items-center space-x-2 mb-4" title="Return to Homepage">
               <svg className="h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
              </svg>
              <span className="text-xl font-bold text-zinc-900">MacroSoftics</span>
            </ReactRouterDOM.Link>
            <p className="text-sm text-zinc-500">
                AI-powered tools designed to simplify your workflow and boost productivity.
            </p>
            <div className="flex space-x-4 mt-6">
                {socialLinks.map(link => (
                    <a 
                      href={link.path} 
                      key={link.title} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-zinc-400 hover:text-indigo-600 transition-colors" 
                      aria-label={`Visit our ${link.title} page`}
                      title={`Visit our ${link.title} profile`}
                    >
                        <link.icon className="h-6 w-6" />
                    </a>
                ))}
            </div>
          </div>

          {/* Tools Column */}
          <div>
            <h3 className="font-semibold text-zinc-900 mb-4">Tools</h3>
            <ul className="space-y-2">
              {toolLinks.map(link => (
                <li key={link.path}>
                  <ReactRouterDOM.Link 
                    to={link.path} 
                    className="text-sm text-zinc-500 hover:text-indigo-600 transition-colors" 
                    aria-label={`Navigate to the ${link.title} page`}
                    title={`Explore the ${link.title} tool`}
                  >
                    {link.title}
                  </ReactRouterDOM.Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Company Column */}
          <div>
            <h3 className="font-semibold text-zinc-900 mb-4">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map(link => (
                <li key={link.path}>
                  <ReactRouterDOM.Link 
                    to={link.path} 
                    className="text-sm text-zinc-500 hover:text-indigo-600 transition-colors" 
                    aria-label={`Navigate to the ${link.title} page`}
                    title={`Navigate to the ${link.title} page`}
                  >
                    {link.title}
                  </ReactRouterDOM.Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="font-semibold text-zinc-900 mb-4">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map(link => (
                <li key={link.path}>
                  <ReactRouterDOM.Link 
                    to={link.path} 
                    className="text-sm text-zinc-500 hover:text-indigo-600 transition-colors" 
                    aria-label={`Navigate to the ${link.title} page`}
                    title={`Navigate to the ${link.title} page`}
                  >
                    {link.title}
                  </ReactRouterDOM.Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Us Column */}
          <div>
            <h3 className="font-semibold text-zinc-900 mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="mailto:support@macrosoftics.com" 
                  className="text-sm text-zinc-500 hover:text-indigo-600 transition-colors" 
                  aria-label="Email us at support@macrosoftics.com"
                  title="Send us an email"
                >
                  support@macrosoftics.com
                </a>
              </li>
              <li>
                <a 
                  href="tel:+11234567890" 
                  className="text-sm text-zinc-500 hover:text-indigo-600 transition-colors" 
                  aria-label="Call us at +1 (123) 456-7890"
                  title="Give us a call"
                >
                  +1 (123) 456-7890
                </a>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-zinc-200 pt-6 text-center text-sm text-zinc-500">
          <p>&copy; {currentYear} MacroSoftics.com. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;