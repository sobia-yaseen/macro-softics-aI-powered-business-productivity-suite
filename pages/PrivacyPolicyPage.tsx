
import React from 'react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <Seo
        title="Privacy Policy | MacroSoftics"
        description="Read the MacroSoftics Privacy Policy to understand how we collect, use, and protect your data when you use our services."
      />
      <PageHeader 
        title="Privacy Policy"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Privacy Policy' }
        ]}
      />
      <div className="max-w-4xl mx-auto py-12 md:py-16 px-4">
        <div className="space-y-6 text-zinc-600 leading-relaxed child-h2:text-2xl child-h2:font-bold child-h2:text-zinc-800 child-h2:pt-4">
          <p>
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p>
              MacroSoftics.com ("us", "we", or "our") operates the MacroSoftics website (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
          </p>

          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Information Collection and Use</h2>
          <p>
              We collect several different types of information for various purposes to provide and improve our Service to you. This may include, but is not limited to, usage data and data you provide when using our applications (e.g., images for the optimizer, data for invoices).
          </p>

          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Use of Data</h2>
          <p>
              MacroSoftics.com uses the collected data for various purposes:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-4">
              <li>To provide and maintain the Service</li>
              <li>To notify you about changes to our Service</li>
              <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
              <li>To provide customer care and support</li>
              <li>To provide analysis or valuable information so that we can improve the Service</li>
              <li>To monitor the usage of the Service</li>
              <li>To detect, prevent and address technical issues</li>
          </ul>

          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Security of Data</h2>
          <p>
              The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
          </p>

          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Changes to This Privacy Policy</h2>
          <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
          </p>

          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Contact Us</h2>
          <p>
              If you have any questions about this Privacy Policy, please contact us by visiting the contact page on our website.
          </p>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;