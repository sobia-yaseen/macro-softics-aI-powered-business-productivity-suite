
import React from 'react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';

const AboutUsPage: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About MacroSoftics",
    "description": "Learn about the mission and team behind MacroSoftics. We're dedicated to building powerful, intuitive software solutions to simplify business workflows."
  };
  
  return (
    <>
      <Seo
        title="About Us | MacroSoftics"
        description="Learn about the mission and team behind MacroSoftics. We're dedicated to building powerful, intuitive software solutions to simplify business workflows."
        structuredData={structuredData}
      />
      <PageHeader 
        title="About MacroSoftics"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'About Us' }
        ]}
      />
      <div className="max-w-4xl mx-auto py-12 md:py-16 px-4">
        <div className="space-y-6 text-zinc-600 leading-relaxed child-h2:text-2xl child-h2:font-bold child-h2:text-zinc-800 child-h2:pt-4">
          <p>
            Founded on the principle that technology should simplify, not complicate, MacroSoftics is dedicated to building powerful, intuitive software solutions for modern businesses. Our journey began with a simple observation: small businesses and entrepreneurs were spending too much time on repetitive administrative tasks and not enough on what they do best—growing their business.
          </p>
          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Our Mission</h2>
          <p>
            Our mission is to empower businesses with a suite of productivity tools that are seamlessly integrated, easy to use, and genuinely effective. We believe that by automating workflows and providing clear insights, we can help our users save time, reduce stress, and make smarter decisions. From generating professional invoices to managing expenses and optimizing creative assets, our tools are designed to handle the heavy lifting so you can focus on your core mission.
          </p>
          <h2 className="text-2xl font-bold text-zinc-800 pt-4">Our Team</h2>
          <p>
            We are a passionate team of developers, designers, and business strategists who are obsessed with user experience and customer success. We are constantly listening to feedback, iterating on our products, and exploring new ways to solve the real-world challenges our customers face.
          </p>
          <p>
            Thank you for choosing MacroSoftics. We're excited to be a part of your success story.
          </p>
        </div>
      </div>
    </>
  );
};

export default AboutUsPage;