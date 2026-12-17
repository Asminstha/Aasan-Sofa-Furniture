import { Helmet } from "react-helmet-async";
import { business, seo } from "../data/config";
import { industry } from "../config/activeIndustry";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  structuredData?: Record<string, unknown>[];
}

export default function Seo({
  title,
  description,
  path,
  image,
  structuredData = [],
}: SeoProps) {
  const url = `${seo.siteUrl}${path}`;
  const fullTitle = `${title} | ${seo.siteName}`;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": industry.seo.schemaType,
    name: business.legalName,
    image,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.line1,
      addressLocality: industry.seo.schemaLocality,
      addressCountry: industry.seo.schemaCountry,
    },
    telephone: business.phone.primary,
    email: business.email,
    url: seo.siteUrl,
    sameAs: [business.social.facebook, business.social.instagram].filter(
      Boolean
    ),
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="keywords" content={seo.keywords.join(", ")} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={seo.siteName} />
      {image && <meta property="og:image" content={image} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}

      <script type="application/ld+json">
        {JSON.stringify(localBusinessSchema)}
      </script>
      {structuredData.map((data, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
}
