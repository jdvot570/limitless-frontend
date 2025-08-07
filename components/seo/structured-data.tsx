"use client";

export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Limitless",
    "url": "https://limitless.today",
    "logo": "https://cdn.prod.website-files.com/686c2981d4b896cb4b4ebd78/686c2b355856811cc2943a8c_Logo.svg",
    "description": "Preventive healthcare platform offering personalized biomarker testing and health optimization with 100+ biomarkers analyzed by licensed doctors.",
    "founder": {
      "@type": "Person",
      "name": "Alex Cardon"
    },
    "industry": "Healthcare Technology",
    "serviceArea": ["Europe", "North America"],
    "speciality": ["Preventive Healthcare", "Biomarker Testing", "Personalized Medicine", "Health Optimization"],
    "sameAs": [
      "https://www.limitless.today"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "areaServed": "Global",
      "availableLanguage": ["English", "French", "Dutch"]
    }
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Limitless Health Testing",
    "provider": {
      "@type": "Organization",
      "name": "Limitless"
    },
    "description": "Comprehensive biomarker testing with 100+ markers, personalized health plans, and licensed doctor reviews.",
    "serviceType": "Preventive Healthcare",
    "areaServed": "Worldwide",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Health Testing Plans",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Limitless ONE",
            "description": "1 complete blood test with 60+ biomarkers"
          }
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Service",
            "name": "Limitless EVOLVE",
            "description": "2 ultra-complete blood tests with 100+ biomarkers"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service", 
            "name": "Limitless ULTIMATE",
            "description": "Complete testing suite with blood, gut microbiome, and urine tests"
          }
        }
      ]
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Limitless",
    "url": "https://limitless.today",
    "description": "Life is long. Make it limitless. Track, understand, and optimize over 100+ biomarkers to thrive for life.",
    "publisher": {
      "@type": "Organization",
      "name": "Limitless"
    },
    "inLanguage": ["en", "fr", "nl"],
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://limitless.today/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Where can I do my blood test?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can take the blood test at any of our certified partner labs across the country, or we can arrange for a mobile phlebotomist to come to your home or office for added convenience."
        }
      },
      {
        "@type": "Question",
        "name": "How is Limitless different from regular blood tests?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Limitless goes beyond basic health markers to provide comprehensive analysis of over 100+ biomarkers, personalized lifestyle recommendations, and ongoing health optimization rather than just disease detection."
        }
      },
      {
        "@type": "Question",
        "name": "Is a real doctor checking my results?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, all results are reviewed by our team of licensed doctors who provide clinical notes and personalized insights based on your biomarkers and health profile."
        }
      },
      {
        "@type": "Question",
        "name": "How often should I get tested?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We recommend retesting every 6 months to track your progress and adjust your personalized health plan. This allows us to monitor trends and optimize your recommendations."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}