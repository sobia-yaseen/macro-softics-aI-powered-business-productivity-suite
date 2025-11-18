
import React, { useState } from 'react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const ContactUsPage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact MacroSoftics",
    "description": "Get in touch with the MacroSoftics team. We're here to help with any questions, feedback, or support requests."
  };

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
    }
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      // Simulate form submission
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 1500);
    }
  };

  if (isSubmitted) {
    return (
      <>
        <Seo
          title="Message Sent | Contact Us | MacroSoftics"
          description="Thank you for contacting MacroSoftics. We have received your message and will get back to you shortly."
        />
        <PageHeader 
            title="Thank You!"
            breadcrumbs={[
              { label: 'Home', path: '/' },
              { label: 'Contact Us' }
            ]}
        />
        <div className="max-w-4xl mx-auto py-12 md:py-16 px-4">
            <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-lg p-6 text-center">
                <h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
                <p>Thank you for contacting us. We'll get back to you as soon as possible.</p>
            </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Seo
        title="Contact Us | MacroSoftics"
        description="Get in touch with the MacroSoftics team. We're here to help with any questions, feedback, or support requests."
        structuredData={structuredData}
      />
      <PageHeader 
        title="Contact Us"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Contact Us' }
        ]}
      />
      <div className="max-w-4xl mx-auto py-12 md:py-16 px-4">
        <p className="mb-8 text-zinc-600 leading-relaxed text-center max-w-2xl mx-auto">
          Have a question, feedback, or need support? Fill out the form below, and our team will get back to you shortly.
        </p>
        <div className="bg-white p-8 rounded-lg shadow-sm border border-zinc-200">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full p-2 border ${errors.name ? 'border-red-500' : 'border-zinc-300'} rounded-md bg-transparent focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500`}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full p-2 border ${errors.email ? 'border-red-500' : 'border-zinc-300'} rounded-md bg-transparent focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500`}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="message" className="block text-sm font-medium text-zinc-700 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className={`w-full p-2 border ${errors.message ? 'border-red-500' : 'border-zinc-300'} rounded-md bg-transparent focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500`}
              />
              {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
            </div>
            <div className="mt-8 text-right">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-indigo-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-zinc-400 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ContactUsPage;