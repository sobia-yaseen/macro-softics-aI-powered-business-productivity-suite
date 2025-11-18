
import React, { useEffect } from 'react';

interface SeoProps {
  title: string;
  description: string;
  structuredData?: object;
}

const Seo: React.FC<SeoProps> = ({ title, description, structuredData }) => {
  useEffect(() => {
    // 1. Update Title
    document.title = title;

    // 2. Update Meta Description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // 3. Update Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    // window.location.href includes the full path with hash, which is correct for HashRouter
    canonicalLink.setAttribute('href', window.location.href);

    // 4. Update Structured Data
    // FIX: Cast to HTMLScriptElement to solve TypeScript error and ensure type is always set.
    let script = document.getElementById('structured-data-script') as HTMLScriptElement | null;
    if (structuredData) {
        if (!script) {
            script = document.createElement('script');
            script.id = 'structured-data-script';
            document.head.appendChild(script);
        }
        script.type = 'application/ld+json';
        script.innerHTML = JSON.stringify(structuredData);
    } else if (script) {
        // Remove script if no structured data is provided for the current page
        script.remove();
    }

  }, [title, description, structuredData]);

  return null; // This component doesn't render anything
};

export default Seo;
