import React from 'react';
// FIX: Use namespace import for react-router-dom to avoid potential module resolution issues.
import * as ReactRouterDOM from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ImageOptimizerPage from './pages/ImageOptimizerPage';
import InvoiceGeneratorPage from './pages/InvoiceGeneratorPage';
import ExpenseManagementPage from './pages/ExpenseManagementPage';
import AboutUsPage from './pages/AboutUsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsAndConditionsPage from './pages/TermsAndConditionsPage';
import ContactUsPage from './pages/ContactUsPage';
import CookieConsent from './components/CookieConsent';
import CallToActionBanner from './components/CallToActionBanner';
import SplitCsvPage from './pages/SplitCsvPage';
import CodeDiffCheckerPage from './pages/CodeDiffCheckerPage';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  return (
    <ReactRouterDOM.HashRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen text-zinc-800">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <ReactRouterDOM.Routes>
            <ReactRouterDOM.Route path="/" element={<HomePage />} />
            <ReactRouterDOM.Route path="/image-optimizer" element={<ImageOptimizerPage />} />
            <ReactRouterDOM.Route path="/split-csv" element={<SplitCsvPage />} />
            <ReactRouterDOM.Route path="/code-diff-checker" element={<CodeDiffCheckerPage />} />
            <ReactRouterDOM.Route path="/invoice-generator" element={<InvoiceGeneratorPage />} />
            <ReactRouterDOM.Route path="/expense-management" element={<ExpenseManagementPage />} />
            <ReactRouterDOM.Route path="/about" element={<AboutUsPage />} />
            <ReactRouterDOM.Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <ReactRouterDOM.Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
            <ReactRouterDOM.Route path="/contact" element={<ContactUsPage />} />
          </ReactRouterDOM.Routes>
        </main>
        <CallToActionBanner />
        <Footer />
        <CookieConsent />
      </div>
    </ReactRouterDOM.HashRouter>
  );
};

export default App;