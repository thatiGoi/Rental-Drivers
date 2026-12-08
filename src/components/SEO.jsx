
import React from "react";
import { Helmet } from "react-helmet-async";

const SEO = ({
  title,
  description,
  path = "/",
  businessSchema = false,
}) => {
  const siteUrl = (
    import.meta.env.VITE_SITE_URL || ""
  ).replace(/\/+$/, "");

  const canonicalUrl = siteUrl
    ? `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`
    : undefined;

  const imageUrl = siteUrl
    ? `${siteUrl}/city-car.jpg`
    : undefined;

  // Local Business Structured Data
  const businessData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",

    name: "City Car Drivers Agency",

    description:
      "Car driver services in Hyderabad, including temporary, permanent, airport transfer and outstation drivers.",

    telephone: "+918179767441",

    foundingDate: "2006",

    address: {
      "@type": "PostalAddress",
      streetAddress:
        "#607, I-Type, Site-5, HUDA Colony, Borabanda",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },

    areaServed: {
      "@type": "City",
      name: "Hyderabad",
    },
  };

  if (siteUrl) {
    businessData.url = siteUrl;
  }

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>

      <meta
        name="description"
        content={description}
      />

      <meta
        name="robots"
        content={
          import.meta.env.DEV
            ? "noindex, nofollow"
            : "index, follow"
        }
      />

      {/* Canonical URL */}
      {canonicalUrl && (
        <link
          rel="canonical"
          href={canonicalUrl}
        />
      )}

      {/* Open Graph SEO */}
      <meta property="og:type" content="website" />

      <meta
        property="og:site_name"
        content="City Car Drivers Agency"
      />

      <meta property="og:title" content={title} />

      <meta
        property="og:description"
        content={description}
      />

      {canonicalUrl && (
        <meta
          property="og:url"
          content={canonicalUrl}
        />
      )}

      {imageUrl && (
        <>
          <meta
            property="og:image"
            content={imageUrl}
          />

          <meta
            property="og:image:alt"
            content="City Car Drivers Agency Hyderabad"
          />
        </>
      )}

      {/* Twitter SEO */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={title}
      />

      <meta
        name="twitter:description"
        content={description}
      />

      {imageUrl && (
        <meta
          name="twitter:image"
          content={imageUrl}
        />
      )}

      {/* Local Business Schema */}
      {businessSchema && (
        <script type="application/ld+json">
          {JSON.stringify(businessData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
