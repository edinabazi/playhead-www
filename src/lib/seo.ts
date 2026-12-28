import {
  app,
  downloads,
  faqs,
  features,
  formats,
  links,
  screenshots,
  seo,
  siteUrl,
} from "../content/site";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": absoluteUrl("/#faq"),
    url: absoluteUrl("/#faq"),
    name: "Playhead FAQs",
    inLanguage: "en",
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#app") },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      "@id": absoluteUrl(`/#${faq.id}`),
      url: absoluteUrl(`/#${faq.id}`),
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Describes Playhead as software for search engines and AI assistants: what it is, what it
 * costs, where it runs, and where to get it.
 */
export function softwareJsonLd() {
  const author = {
    "@type": "Person",
    "@id": absoluteUrl("/#author"),
    name: app.author.name,
    url: app.author.url,
  };
  const organization = {
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: app.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/assets/playhead-icon.png"),
    founder: { "@id": author["@id"] },
    sameAs: [links.github],
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: absoluteUrl("/"),
        name: app.name,
        description: seo.description,
        inLanguage: "en",
        publisher: { "@id": organization["@id"] },
        mainEntity: { "@id": absoluteUrl("/#app") },
      },
      organization,
      author,
      {
        "@type": "SoftwareSourceCode",
        "@id": absoluteUrl("/#source"),
        name: "Playhead source code",
        codeRepository: links.github,
        programmingLanguage: "Rust",
        license: app.license,
        author: { "@id": author["@id"] },
        targetProduct: { "@id": absoluteUrl("/#app") },
      },
      {
        "@type": "SoftwareApplication",
        "@id": absoluteUrl("/#app"),
        name: app.name,
        description: seo.description,
        url: absoluteUrl("/"),
        applicationCategory: "MultimediaApplication",
        applicationSubCategory: "Music player",
        operatingSystem: app.operatingSystems,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          url: absoluteUrl("/#downloads"),
        },
        isAccessibleForFree: true,
        license: app.license,
        downloadUrl: downloads.flatMap(({ files }) =>
          files.map(([, href]) => href),
        ),
        installUrl: absoluteUrl("/#downloads"),
        releaseNotes: links.releaseNotes,
        sameAs: [links.github],
        screenshot: screenshots.map(({ src }) => absoluteUrl(src)),
        image: absoluteUrl("/assets/playhead-icon.png"),
        author: { "@id": author["@id"] },
        featureList: [
          ...features.map(({ title }) => title.join(" ")),
          `Plays ${formats.join(", ")}`,
        ],
      },
    ],
  };
}

export const pageSeo = {
  ...seo,
  canonicalUrl: absoluteUrl(seo.canonicalPath),
  openGraph: {
    ...seo.openGraph,
    image: absoluteUrl(seo.openGraph.image),
  },
  twitter: {
    ...seo.twitter,
    image: absoluteUrl(seo.twitter.image),
  },
};
