import React from 'react';
import Seo from '../components/Seo';
import { CodeDiffIcon } from '../components/icons/CodeDiffIcon';

const CodeDiffCheckerPage: React.FC = () => {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Code Diff Checker (Coming Soon)",
        "description": "A powerful Code Diff Checker is coming soon. Instantly compare two versions of code or text to see the differences, securely in your browser."
    };

    return (
        <>
            <Seo
                title="Code Diff Checker (Coming Soon) | MacroSoftics"
                description="A powerful Code Diff Checker is coming soon. Instantly compare two versions of code or text to see the differences, securely in your browser."
                structuredData={structuredData}
            />
            <div className="flex flex-col items-center justify-center text-center h-full min-h-[50vh]">
                <div className="bg-indigo-100 rounded-full p-6 mb-6">
                    <CodeDiffIcon className="w-16 h-16 text-indigo-600" />
                </div>
                <h1 className="text-3xl font-bold text-zinc-900">Code Diff Checker</h1>
                <p className="mt-4 text-lg text-zinc-500">
                    This feature is currently under construction. Please check back soon!
                </p>
            </div>
        </>
    );
};

export default CodeDiffCheckerPage;