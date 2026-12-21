import Head from "next/head";
import { siteConfig } from "@/utils/siteConfig";

export type SeoHeadProps = {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogType?: "website" | "article" | "profile";
  ogImage?: string;
  ogImageAlt?: string;
  robots?: string;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
};

const DEFAULT_OG_IMAGE_ALT =
  "Rishit Ghosh — Aspiring Software Engineer | AI & ML Student. Software Systems, Applied AI/ML, and Developer Tooling.";

function serializeJsonLd(data: Record<string, unknown> | Array<Record<string, unknown>>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function SeoHead({
  title,
  description,
  canonicalUrl,
  ogType = "website",
  ogImage,
  ogImageAlt = DEFAULT_OG_IMAGE_ALT,
  robots,
  structuredData,
}: SeoHeadProps) {
  const defaultImage = `${siteConfig.url}${siteConfig.ogImage.replace(/^\//, "")}`;
  const resolvedImage = ogImage ?? defaultImage;

  return (
    <Head>
      <title key="title">{title}</title>
      <meta key="description" name="description" content={description} />
      <meta key="author" name="author" content={siteConfig.author} />
      {robots ? <meta key="robots" name="robots" content={robots} /> : null}
      {canonicalUrl ? <link key="canonical" rel="canonical" href={canonicalUrl} /> : null}

      <meta key="og:site_name" property="og:site_name" content="Rishit Ghosh — Portfolio" />
      <meta key="og:title" property="og:title" content={title} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:type" property="og:type" content={ogType} />
      {canonicalUrl ? <meta key="og:url" property="og:url" content={canonicalUrl} /> : null}
      <meta key="og:image" property="og:image" content={resolvedImage} />
      <meta key="og:image:width" property="og:image:width" content="1200" />
      <meta key="og:image:height" property="og:image:height" content="630" />
      <meta key="og:image:alt" property="og:image:alt" content={ogImageAlt} />

      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:title" name="twitter:title" content={title} />
      <meta key="twitter:description" name="twitter:description" content={description} />
      <meta key="twitter:image" name="twitter:image" content={resolvedImage} />
      <meta key="twitter:image:alt" name="twitter:image:alt" content={ogImageAlt} />

      {structuredData ? (
        <script
          key="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        />
      ) : null}
    </Head>
  );
}
