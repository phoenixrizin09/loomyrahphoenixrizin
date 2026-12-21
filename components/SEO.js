import Head from 'next/head';

export default function SEO({ title, description, image, url, type = 'website' }) {
  const baseUrl = 'https://loomyrahphoenixrizin.pages.dev';
  const canonicalUrl = `${baseUrl}${url || ''}`;
  const ogImage = image || `${baseUrl}/images/og-default.png`;
  const pageTitle = title ? `${title} — LOOMYRAH` : 'LOOMYRAH';
  const pageDescription = description || 'LOOMYRAH is an independent platform exploring uncomfortable truths, breaking stigmas, challenging systemic injustice, amplifying overlooked voices and promoting compassion, justice, accessibility and accountability.';

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="LOOMYRAH" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={ogImage} />
    </Head>
  );
}
