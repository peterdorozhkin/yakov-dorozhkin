import { faqs, pageTitle, pageDescription, site, siteUrl } from "@/lib/site";

export function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Physician",
        "@id": `${siteUrl}/#physician`,
        name: site.fullName,
        alternateName: site.name,
        description:
          "Психиатр, нарколог и психотерапевт. Частный приём взрослых и детей с 8 лет в Королёве, онлайн и с выездом на дом.",
        url: siteUrl,
        image: `${siteUrl}/dorozhkin-portrait.webp`,
        telephone: site.phone,
        email: site.email,
        medicalSpecialty: "https://schema.org/Psychiatric",
        knowsAbout: [
          "Психиатрия",
          "Наркология",
          "Психотерапия",
          "Когнитивно-поведенческая терапия",
          "Терапия принятия и ответственности",
          "Лечение тревожных расстройств",
          "Лечение депрессии",
          "Лечение зависимостей",
        ],
        availableService: [
          { "@type": "MedicalProcedure", name: "Консультация психиатра-нарколога" },
          { "@type": "MedicalProcedure", name: "Психотерапия (КПТ, ACT, SST)" },
          { "@type": "MedicalProcedure", name: "Онлайн-консультация" },
          { "@type": "MedicalProcedure", name: "Выезд на дом" },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Королёв",
          addressRegion: "Московская область",
          streetAddress: "ул. Б. Хмельницкого, д. 25А",
          addressCountry: "RU",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: site.geo.lat,
          longitude: site.geo.lng,
        },
        areaServed: ["Королёв", "Москва", "Московская область"],
        priceRange: "от 10 000 ₽",
        makesOffer: [
          {
            "@type": "Offer",
            name: "Очная консультация в кабинете",
            price: "10000",
            priceCurrency: "RUB",
          },
          {
            "@type": "Offer",
            name: "Выезд на дом",
            priceCurrency: "RUB",
            description: "от 15 000 ₽, стоимость зависит от адреса",
          },
        ],
        memberOf: {
          "@type": "Organization",
          name: "Ассоциация когнитивно-поведенческой психотерапии",
        },
        award: [
          "Патент РФ на изобретение «Способ лечения наркомании» (2001)",
          "Книга «Синдром менеджера» (2006)",
        ],
        sameAs: [site.sberUrl],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Яков Дорожкин — психиатр, нарколог и психотерапевт",
        inLanguage: "ru-RU",
        publisher: { "@id": `${siteUrl}/#physician` },
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: pageTitle,
        description: pageDescription,
        inLanguage: "ru-RU",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#physician` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteUrl}/dorozhkin-portrait.webp`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
