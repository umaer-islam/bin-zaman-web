import { Helmet } from "react-helmet-async";
import { COMPANY } from "../../data/site-data";

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  breadcrumbs?: BreadcrumbItem[];
  extraSchema?: Record<string, unknown>;
}

export function SeoHead({
  title,
  description,
  path,
  keywords,
  breadcrumbs,
  extraSchema,
}: SeoHeadProps) {
  const canonicalUrl = `${COMPANY.siteUrl}${path === "/" ? "/" : path}`;

  const breadcrumbSchema = breadcrumbs
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.name,
          item: `${COMPANY.siteUrl}${item.path === "/" ? "/" : item.path}`,
        })),
      }
    : null;

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={`${COMPANY.siteUrl}/favicon.png`} />

      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${COMPANY.siteUrl}/favicon.png`} />

      {breadcrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      )}
      {extraSchema && (
        <script type="application/ld+json">
          {JSON.stringify(extraSchema)}
        </script>
      )}
    </Helmet>
  );
}
