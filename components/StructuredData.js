const StructuredData = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Spice Haven Bistro",
    "description": "Authentic flavors from around the world, crafted with passion and served with love",
    "url": "https://spicehavenbistro.com",
    "telephone": "(555) 123-SPICE",
    "email": "info@spicehavenbistro.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Spice Street",
      "addressLocality": "Flavor City",
      "addressRegion": "FC",
      "postalCode": "12345",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "40.74844097932681",
      "longitude": "-74.00425878459418"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
        "opens": "11:00",
        "closes": "22:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Friday", "Saturday"],
        "opens": "11:00",
        "closes": "23:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "12:00",
        "closes": "21:00"
      }
    ],
    "servesCuisine": ["Indian", "Asian", "International"],
    "priceRange": "$$",
    "acceptsReservations": true,
    "hasMenu": "https://spicehavenbistro.com/menu",
    "image": [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "127"
    },
    "review": [
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Sarah Johnson"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5"
        },
        "reviewBody": "Amazing food and excellent service! The butter chicken was absolutely delicious."
      },
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Michael Chen"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5"
        },
        "reviewBody": "Authentic flavors and cozy atmosphere. Highly recommend the biryani!"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/spicehavenbistro",
      "https://www.instagram.com/spicehavenbistro",
      "https://www.twitter.com/spicehavenbistro"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

export default StructuredData;
