
import { Helmet } from "react-helmet-async";

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL;

export interface SEOData {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  canonicalURL?: string;
  noIndex?: boolean;
  noFollow?: boolean;
  shareImage?: {
    url?: string;
  } | null;
}

interface SEOProps {
  seo?: SEOData | null;
  fallbackTitle?: string;
}

const SEO = ({
  seo,
  fallbackTitle = "Our Website",
}: SEOProps) => {
  const title = seo?.metaTitle || fallbackTitle;

  const description =
    seo?.metaDescription || "";

  const image = seo?.shareImage?.url
    ? seo.shareImage.url.startsWith("http")
      ? seo.shareImage.url
      : `${STRAPI_URL}${seo.shareImage.url}`
    : "";

  const robots = [
    seo?.noIndex ? "noindex" : "index",
    seo?.noFollow ? "nofollow" : "follow",
  ].join(", ");

  return (
    <Helmet>
      <title>{title}</title>

      {description && (
        <meta
          name="description"
          content={description}
        />
      )}

      {seo?.keywords && (
        <meta
          name="keywords"
          content={seo.keywords}
        />
      )}

      <meta name="robots" content={robots} />

      {seo?.canonicalURL && (
        <link
          rel="canonical"
          href={seo.canonicalURL}
        />
      )}

      <meta property="og:title" content={title} />

      {description && (
        <meta
          property="og:description"
          content={description}
        />
      )}

      {image && (
        <>
          <meta property="og:image" content={image} />
          <meta name="twitter:card" content="summary_large_image" />
        </>
      )}
    </Helmet>
  );
};

export default SEO;
