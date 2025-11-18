import React from 'react';
import { APP_FEATURES } from '../constants';
import FeatureSection from '../components/FeatureSection';
import HomeSlider from '../components/HomeSlider';
import KeyBenefitCard from '../components/KeyBenefitCard';
import { AutomationIcon } from '../components/icons/AutomationIcon';
import { PrivacyIcon } from '../components/icons/PrivacyIcon';
import { UxIcon } from '../components/icons/UxIcon';
import TestimonialCard from '../components/TestimonialCard';
import FaqSection from '../components/FaqSection';
import NewsletterSignup from '../components/NewsletterSignup';
import Seo from '../components/Seo';
import { DataIcon } from '../components/icons/DataIcon';
import { CreativeIcon } from '../components/icons/CreativeIcon';
import { BusinessIcon } from '../components/icons/BusinessIcon';

const HomePage: React.FC = () => {
    const keyBenefits = [
        {
            icon: AutomationIcon,
            title: 'Automate & Simplify',
            description: 'Our tools are designed to handle repetitive tasks, saving you time and reducing manual errors so you can focus on growth.',
        },
        {
            icon: PrivacyIcon,
            title: 'Secure & Private',
            description: 'Your data is yours. Many of our tools are browser-based, ensuring your sensitive information never leaves your machine.',
        },
        {
            icon: UxIcon,
            title: 'Intuitive Design',
            description: 'We believe powerful software doesn\'t have to be complicated. Enjoy a clean, user-friendly interface on all our applications.',
        },
    ];

    const solutions = [
        {
            icon: CreativeIcon,
            title: 'For Creatives & Marketers',
            description: 'Enhance your visuals with AI, create stunning graphics, and optimize your marketing assets in seconds.',
        },
        {
            icon: DataIcon,
            title: 'For Data & Developers',
            description: 'Process large datasets, compare code versions, and streamline your development workflow with our secure, browser-based tools.',
        },
        {
            icon: BusinessIcon,
            title: 'For Business Operations',
            description: 'From generating professional invoices to managing expenses, our tools simplify your financial tasks and boost operational efficiency.',
        },
    ];

    const testimonials = [
        {
            quote: "The CSV Splitter saved me hours of manual work. It's incredibly fast and easy to use. A real game-changer for my data processing tasks!",
            author: 'Jane Doe',
            title: 'Data Analyst',
            rating: 5,
        },
        {
            quote: "I love the Code Diff Checker. It's simple, clean, and does exactly what it promises without any fuss. Perfect for quick comparisons.",
            author: 'John Smith',
            title: 'Freelance Developer',
            rating: 5,
        },
        {
            quote: "A fantastic suite of tools that are genuinely useful. The browser-based approach to privacy is a huge plus. Can't wait for the invoice generator!",
            author: 'Emily White',
            title: 'Small Business Owner',
            rating: 4,
        },
    ];

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "MacroSoftics",
        "url": "https://macrosoftics.com",
        "description": "A suite of powerful, intuitive AI and productivity tools designed to simplify your workflow. Optimize images, split CSVs, compare code, and more.",
        "potentialAction": {
            "@type": "SearchAction",
            "target": "https://macrosoftics.com/search?q={search_term_string}",
            "query-input": "required name=search_term_string"
        }
    };


    return (
        <>
            <Seo
                title="MacroSoftics | AI & Productivity Tools for Modern Businesses"
                description="A suite of powerful, intuitive AI and productivity tools designed to simplify your workflow. Optimize images, split CSVs, compare code, and more."
                structuredData={structuredData}
            />
            <div className="space-y-16 md:space-y-24">
                <HomeSlider />

                <section className="container mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-zinc-900">Why Choose MacroSoftics?</h2>
                        <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
                            We build simple, powerful, and secure tools to help you work smarter, not harder.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {keyBenefits.map((benefit, index) => (
                            <KeyBenefitCard key={index} {...benefit} />
                        ))}
                    </div>
                </section>
                
                <section className="container mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-zinc-900">A Solution for Every Need</h2>
                        <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
                            Whatever your role, our suite of tools provides quick, effective solutions to your most common tasks.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {solutions.map((solution, index) => (
                            <KeyBenefitCard key={index} {...solution} />
                        ))}
                    </div>
                </section>

                <div>
                    {APP_FEATURES.map((feature, index) => (
                        <FeatureSection key={feature.id} feature={feature} index={index} />
                    ))}
                </div>
                
                <section className="container mx-auto">
                     <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-zinc-900">What Our Users Say</h2>
                        <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
                           Trusted by professionals and business owners.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <TestimonialCard key={index} {...testimonial} />
                        ))}
                    </div>
                </section>

                <FaqSection />
                
                <section className="container mx-auto">
                    <NewsletterSignup />
                </section>

            </div>
        </>
    );
};

export default HomePage;