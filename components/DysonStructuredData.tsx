interface DysonStructuredDataProps {
  title: string;
  description: string;
  path: string;
  pageType?: "CollectionPage" | "WebPage";
  region?: string;
}

export function DysonStructuredData({
  title,
  description,
  path,
  pageType = "WebPage",
  region,
}: DysonStructuredDataProps) {
  const url = `https://after-warranty.com${path}`;
  const pageName = title.replace(/\s+\([^)]+\)$/, "");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": pageType,
      name: title,
      headline: title,
      description,
      url,
      isPartOf: {
        "@type": "WebSite",
        name: "After-Warranty.com",
        url: "https://after-warranty.com",
      },
      about: [
        { "@type": "Brand", name: "Dyson" },
        { "@type": "Thing", name: "Dyson warranty" },
        { "@type": "Thing", name: "Dyson repair after warranty" },
      ],
      audience: {
        "@type": "Audience",
        audienceType: "Dyson owners comparing warranty status, repair options, and replacement decisions",
      },
      inLanguage: "en",
      ...(region
        ? {
            spatialCoverage: {
              "@type": "Place",
              name: region.toUpperCase(),
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://after-warranty.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Dyson",
          item: "https://after-warranty.com/dyson",
        },
        ...(path === "/dyson"
          ? []
          : [
              {
                "@type": "ListItem",
                position: 3,
                name: pageName,
                item: url,
              },
            ]),
      ],
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
