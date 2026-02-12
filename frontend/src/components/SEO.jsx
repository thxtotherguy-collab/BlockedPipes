import React from 'react';
import { Helmet } from 'react-helmet-async';

// Business information - single source of truth
export const businessInfo = {
  name: 'Blocked Pipes',
  slogan: 'High-Pressure Jetting. Low-Stress Living',
  phone: '+27 82 412 0035',
  phoneFormatted: '+27824120035',
  email: 'info@blockedpipes.co.za',
  address: {
    street: '47 Outspan Rd',
    locality: 'Morningside',
    region: 'Sandton',
    postalCode: '2057',
    country: 'South Africa',
    countryCode: 'ZA'
  },
  url: 'https://blockedpipes.co.za',
  logo: 'https://customer-assets.emergentagent.com/job_plumb-solution/artifacts/zd763sny_Blocked%20Pipes%20symbol%20Logo.png',
  priceRange: 'R350 - R15000',
  serviceAreas: [
    'Sandton', 'Randburg', 'Fourways', 'Midrand', 'Bryanston', 'Roodepoort',
    'Bedfordview', 'Edenvale', 'Kempton Park', 'Germiston', 'Alberton',
    'Johannesburg South', 'Johannesburg CBD', 'Parktown', 'Houghton', 'Melville'
  ],
  socialMedia: {
    facebook: 'https://facebook.com/blockedpipes',
    instagram: 'https://instagram.com/blockedpipes'
  }
};

// Local Business Schema (JSON-LD)
export const LocalBusinessSchema = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Plumber',
    '@id': businessInfo.url,
    name: businessInfo.name,
    image: businessInfo.logo,
    logo: businessInfo.logo,
    url: businessInfo.url,
    telephone: businessInfo.phone,
    email: businessInfo.email,
    priceRange: businessInfo.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: businessInfo.address.street,
      addressLocality: businessInfo.address.locality,
      addressRegion: businessInfo.address.region,
      postalCode: businessInfo.address.postalCode,
      addressCountry: businessInfo.address.countryCode
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -26.0809,
      longitude: 28.0636
    },
    areaServed: businessInfo.serviceAreas.map(area => ({
      '@type': 'City',
      name: area + ', Johannesburg, South Africa'
    })),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59'
    },
    sameAs: [
      businessInfo.socialMedia.facebook,
      businessInfo.socialMedia.instagram
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Plumbing Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Blocked Drain Unblocking'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'High-Pressure Drain Jetting'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Emergency Plumbing'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Burst Pipe Repairs'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Geyser Repairs'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Leak Detection & Repairs'
          }
        }
      ]
    }
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

// SEO Meta Component
const SEO = ({
  title = '',
  description = '',
  canonical = '',
  type = 'website',
  image = '',
  article = null
}) => {
  const siteTitle = 'Blocked Pipes | Plumbing Johannesburg';
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
  const defaultDescription = 'Professional plumbing services in Johannesburg. 24/7 emergency plumber for blocked drains, burst pipes, geyser repairs & more. Fast response, fair prices. Call +27 82 412 0035';
  const metaDescription = description || defaultDescription;
  const defaultImage = businessInfo.logo;
  const metaImage = image || defaultImage;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{String(fullTitle)}</title>
      <meta name="title" content={String(fullTitle)} />
      <meta name="description" content={String(metaDescription)} />
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:locale" content="en_ZA" />
      <meta property="og:site_name" content={businessInfo.name} />
      {canonical && <meta property="og:url" content={canonical} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />

      {/* Article specific */}
      {article && (
        <>
          <meta property="article:published_time" content={article.publishedTime} />
          <meta property="article:author" content={businessInfo.name} />
          <meta property="article:section" content={article.section} />
        </>
      )}

      {/* Geo Tags */}
      <meta name="geo.region" content="ZA-GT" />
      <meta name="geo.placename" content="Johannesburg" />
      <meta name="geo.position" content="-26.0809;28.0636" />
      <meta name="ICBM" content="-26.0809, 28.0636" />
    </Helmet>
  );
};

// Service Schema for service pages
export const ServiceSchema = ({ serviceName, serviceDescription, serviceUrl }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description: serviceDescription,
    url: serviceUrl,
    provider: {
      '@type': 'Plumber',
      name: businessInfo.name,
      telephone: businessInfo.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: businessInfo.address.street,
        addressLocality: businessInfo.address.locality,
        addressRegion: businessInfo.address.region,
        postalCode: businessInfo.address.postalCode,
        addressCountry: businessInfo.address.countryCode
      }
    },
    areaServed: {
      '@type': 'City',
      name: 'Johannesburg, South Africa'
    }
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

// Blog/Article Schema
export const ArticleSchema = ({ title, description, datePublished, image, url }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description,
    image: image,
    datePublished: datePublished,
    dateModified: datePublished,
    author: {
      '@type': 'Organization',
      name: businessInfo.name,
      url: businessInfo.url
    },
    publisher: {
      '@type': 'Organization',
      name: businessInfo.name,
      logo: {
        '@type': 'ImageObject',
        url: businessInfo.logo
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url
    }
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

// Breadcrumb Schema
export const BreadcrumbSchema = ({ items }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

export default SEO;
