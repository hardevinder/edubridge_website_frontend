import Head from 'next/head';

// canonicalPath: point the canonical at another page (e.g. a module page that duplicates a main page).
// exactTitle: use the title as given, without appending the brand.
export default function SEOHead({ title, description, path = '/', image = '/og-image.png', keywords = [], canonicalPath, exactTitle = false }) {
  const normalizedKeywords = Array.isArray(keywords)
    ? keywords
    : String(keywords || '')
        .split(',')
        .map((keyword) => keyword.trim())
        .filter(Boolean);
  const base = 'https://www.edubridgeerp.in';
  const target = canonicalPath || path;
  const canonical = `${base}${target === '/' ? '/' : target}`;
  // Google shows roughly 60 characters: add the brand only when it fits, and
  // shorten an over-long trailing "| EduBridge ERP" to "| EduBridge".
  let fullTitle = exactTitle || title.includes('EduBridge') ? title : title.length <= 46 ? `${title} | EduBridge ERP` : title.length <= 52 ? `${title} | EduBridge` : title;
  if (fullTitle.length > 62 && fullTitle.endsWith(' | EduBridge ERP')) fullTitle = fullTitle.slice(0, -4);
  if (fullTitle.length > 66 && fullTitle.endsWith(' | EduBridge')) fullTitle = fullTitle.slice(0, -12);
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
      <meta name="googlebot" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
      {normalizedKeywords.length > 0 && <meta name="keywords" content={normalizedKeywords.join(', ')} />}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="EduBridge ERP" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image" content={`${base}${image}`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${base}${image}`} />
      <link rel="icon" href="/favicon.ico" />
    </Head>
  );
}
