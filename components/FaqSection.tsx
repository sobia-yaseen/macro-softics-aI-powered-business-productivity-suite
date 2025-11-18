
import React from 'react';
import FaqItem from './FaqItem';

const faqData = [
  {
    question: 'Are the tools on MacroSoftics free to use?',
    answer: 'Yes, our core tools like the CSV Splitter and Code Diff Checker are completely free. We plan to introduce premium features and paid plans for more advanced functionalities in the future.',
  },
  {
    question: 'Is my data secure when using your tools?',
    answer: 'Absolutely. Privacy is a top priority. Tools like our CSV Splitter and Diff Checker are entirely browser-based, meaning your files and data are never uploaded to our servers. They are processed locally on your machine.',
  },
  {
    question: 'What file formats does the Image Optimizer support?',
    answer: 'The AI Image Optimizer will support a wide range of popular image formats, including JPEG, PNG, WEBP, and more. We aim to provide flexibility for all your creative needs.',
  },
  {
    question: 'Do I need to create an account to use the services?',
    answer: 'For our free, browser-based tools, no account is required. You can use them instantly. Account creation will be necessary for services that require data storage, like the upcoming Invoice Generator and Expense Management tools.',
  },
];

const FaqSection: React.FC = () => {
  return (
    <section className="py-12 md:py-20 bg-zinc-100">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-zinc-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-zinc-600">
            Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
        <div className="max-w-3xl mx-auto mt-8">
          {faqData.map((faq, index) => (
            <FaqItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;