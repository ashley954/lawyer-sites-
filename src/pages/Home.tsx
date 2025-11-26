import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { PracticeAreas } from '@/components/PracticeAreas';
import { AttorneyTeam } from '@/components/AttorneyTeam';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

const Home = () => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "LegalService",
        "name": "Erin McArdle Law",
        "image": "https://www.erinmcardlelaw.com/logo.png",
        "@id": "https://www.erinmcardlelaw.com",
        "url": "https://www.erinmcardlelaw.com",
        "telephone": "+1-423-328-7991",
        "priceRange": "$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "3107 W. Market Street, Suite 1",
            "addressLocality": "Johnson City",
            "addressRegion": "TN",
            "postalCode": "37604",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 36.3134,
            "longitude": -82.3535
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday"
            ],
            "opens": "09:00",
            "closes": "17:00"
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Helmet>
                <title>Erin McArdle Law | Criminal Defense, Family Law, Juvenile Law TN</title>
                <meta name="description" content="Former Prosecutor fighting for your rights. Experienced Johnson City attorney for Criminal Defense, Family Law, and Juvenile Law." />
                <script type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            </Helmet>

            <Navigation />

            <main>
                <Hero />
                <PracticeAreas />
                <AttorneyTeam />
                <ContactSection />
            </main>

            <Footer />
        </div>
    );
};

export default Home;
