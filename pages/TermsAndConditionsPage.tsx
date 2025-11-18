
import React from 'react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';

const TermsAndConditionsPage: React.FC = () => {
  return (
    <>
      <Seo
        title="Terms & Conditions | MacroSoftics"
        description="Review the Terms and Conditions for using the MacroSoftics.com suite of business productivity applications."
      />
      <PageHeader 
        title="Terms & Conditions"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Terms & Conditions' }
        ]}
      />
       <div className="max-w-4xl mx-auto py-12 md:py-16 px-4">
        <div className="space-y-6 text-zinc-600 leading-relaxed child-h2:text-2xl child-h2:font-bold child-h2:text-zinc-800 child-h2:pt-4">
          <p>
              Please read these Terms and Conditions ("Terms", "Terms and Conditions") carefully before using the MacroSoftics.com website (the "Service") operated by MacroSoftics ("us", "we", or "our").
          </p>
          <p>
              Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and others who access or use the Service.
          </p>

          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Accounts</h2>
          <p>
              When you create an account with us, you must provide us with information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
          </p>

          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Intellectual Property</h2>
          <p>
              The Service and its original content, features, and functionality are and will remain the exclusive property of MacroSoftics and its licensors.
          </p>

          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Links To Other Web Sites</h2>
          <p>
              Our Service may contain links to third-party web sites or services that are not owned or controlled by MacroSoftics. MacroSoftics has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party web sites or services.
          </p>
          
          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Termination</h2>
          <p>
              We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
          </p>

          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Governing Law</h2>
          <p>
              These Terms shall be governed and construed in accordance with the laws of our jurisdiction, without regard to its conflict of law provisions.
          </p>

          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Changes</h2>
          <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days' notice prior to any new terms taking effect.
          </p>
        </div>
      </div>
    </>
  );
};

export default TermsAndConditionsPage;