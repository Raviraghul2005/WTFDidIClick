export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) {
    return new URL(configured.startsWith("http") ? configured : `https://${configured}`);
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) {
    return new URL(`https://${vercelProd}`);
  }

  const vercelPreview = process.env.VERCEL_URL;
  if (vercelPreview) {
    return new URL(`https://${vercelPreview}`);
  }

  return new URL("http://localhost:3000");
}
