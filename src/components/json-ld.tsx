import { shaderLinks } from "@/components/shader-links";
import { shaderMetadata } from "@/components/shader-metadata";
import { workItems } from "@/components/shader-data";

export function JsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: shaderMetadata.title,
    legalName: shaderMetadata.legalName,
    description: shaderMetadata.description,
    url: shaderMetadata.url,
    email: "hello@shader.se",
    sameAs: [shaderLinks.instagram, shaderLinks.linkedIn, shaderLinks.twitter],
    location: {
      "@type": "Place",
      name: "Shader Sweden AB",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Laxholmstorget 3",
        addressLocality: "Norrkoping",
        postalCode: "602 21",
        addressCountry: "SE",
      },
    },
  };

  const portfolio = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Portfolio",
    numberOfItems: workItems.length,
    itemListElement: workItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${shaderLinks.site}/work/${item.slug}`,
      name: item.name,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolio) }}
      />
    </>
  );
}
