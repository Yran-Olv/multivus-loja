import React from "react"

export const MULTIVUS_BUSINESS = {
  name: "Multivus Informática",
  alternateName: "Multivus Loja de Informática Santa Juliana MG",
  slogan: "Soluções em tecnologia com qualidade e confiança!",
  url: "https://multivus.shop",
  phoneDisplay: "(34) 93300-5932",
  phoneE164: "+5534933005932",
  whatsappUrl:
    "https://wa.me/5534933005932?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Multivus%20Inform%C3%A1tica%20em%20Santa%20Juliana%20MG%20e%20gostaria%20de%20um%20atendimento.",
  email: "suporte@multivus.com.br",
  streetAddress: "R. Hélio Antônio da Cunha, 615",
  neighborhood: "Horácio Ferreira",
  city: "Santa Juliana",
  state: "MG",
  postalCode: "38175-000",
  country: "BR",
  latitude: -19.3089,
  longitude: -47.5236,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Multivus+Inform%C3%A1tica+R.+H%C3%A9lio+Ant%C3%B4nio+da+Cunha+615+Santa+Juliana+MG",
  instagramUrl: "https://www.instagram.com/multivusinformatica/",
  hoursSummary: "Seg. a Sex. 07h às 19h | Sáb. 07h às 15h",
}

export const LOCAL_FAQ_ITEMS = [
  {
    question: "Qual a melhor loja de informática e assistência técnica em Santa Juliana - MG?",
    answer:
      "A Multivus Informática é referência em Santa Juliana - MG, localizada na R. Hélio Antônio da Cunha, 615 – Horácio Ferreira. Oferecemos manutenção especializada de computadores, notebooks e impressoras, venda de peças e periféricos, upgrades de SSD/memória RAM, criação de sites e automação de WhatsApp para empresas.",
  },
  {
    question: "Qual o horário de atendimento e telefone da Multivus Informática?",
    answer:
      "Atendemos de segunda a sexta-feira das 07h às 19h e aos sábados das 07h às 15h. Você pode falar direto pelo WhatsApp ou telefone (34) 93300-5932 para orçamento rápido.",
  },
  {
    question: "Vocês fazem manutenção de computadores, notebooks e impressoras em Santa Juliana?",
    answer:
      "Sim! Realizamos formatação com backup, limpeza preventiva com troca de pasta térmica, troca de telas e teclados de notebooks, upgrade para SSD e memória RAM, além de manutenção preventiva e corretiva em impressoras jato de tinta, tanque de tinta e laser.",
  },
  {
    question: "A Multivus Informática atende empresas com sistemas e automação de WhatsApp?",
    answer:
      "Sim. Desenvolvemos o Multivus OS (sistema de gestão e ordem de serviço), plataforma de automação de atendimento via WhatsApp com chatbot e multiatendimento, além de criação de sites, lojas virtuais e aplicativos sob medida para empresas de Santa Juliana e região.",
  },
  {
    question: "Vocês atendem cidades próximas a Santa Juliana - MG?",
    answer:
      "Sim! Além do atendimento presencial em Santa Juliana - MG, atendemos clientes e empresas em Nova Ponte, Perdizes, Pedrinópolis, Araxá, Uberaba e toda a região, tanto presencialmente quanto por suporte remoto.",
  },
]

export function LocalSeoSchema() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["ComputerStore", "LocalBusiness"],
    "@id": `${MULTIVUS_BUSINESS.url}/#organization`,
    name: MULTIVUS_BUSINESS.name,
    alternateName: MULTIVUS_BUSINESS.alternateName,
    description:
      "Loja de informática e assistência técnica especializada em Santa Juliana - MG. Manutenção de computadores, notebooks e impressoras, upgrades, venda de peças e periféricos, criação de sites e automação de atendimento via WhatsApp.",
    url: MULTIVUS_BUSINESS.url,
    logo: `${MULTIVUS_BUSINESS.url}/icon.svg`,
    image: `${MULTIVUS_BUSINESS.url}/icon.svg`,
    telephone: MULTIVUS_BUSINESS.phoneE164,
    email: MULTIVUS_BUSINESS.email,
    priceRange: "$$",
    currenciesAccepted: "BRL",
    paymentAccepted: "Pix, Dinheiro, Cartão de Crédito, Cartão de Débito",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${MULTIVUS_BUSINESS.streetAddress} - ${MULTIVUS_BUSINESS.neighborhood}`,
      addressLocality: MULTIVUS_BUSINESS.city,
      addressRegion: MULTIVUS_BUSINESS.state,
      postalCode: MULTIVUS_BUSINESS.postalCode,
      addressCountry: MULTIVUS_BUSINESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: MULTIVUS_BUSINESS.latitude,
      longitude: MULTIVUS_BUSINESS.longitude,
    },
    hasMap: MULTIVUS_BUSINESS.googleMapsUrl,
    areaServed: [
      { "@type": "City", name: "Santa Juliana" },
      { "@type": "City", name: "Nova Ponte" },
      { "@type": "City", name: "Perdizes" },
      { "@type": "City", name: "Pedrinópolis" },
      { "@type": "City", name: "Araxá" },
      { "@type": "City", name: "Uberaba" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "07:00",
        closes: "15:00",
      },
    ],
    sameAs: [MULTIVUS_BUSINESS.instagramUrl, MULTIVUS_BUSINESS.googleMapsUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços e Produtos de Informática em Santa Juliana - MG",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Manutenção de Computadores e Notebooks em Santa Juliana - MG",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Manutenção de Impressoras em Santa Juliana - MG",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Formatação, Upgrades SSD e Memória RAM",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Automação de Atendimento via WhatsApp (Chatbot e Multiatendimento)",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Criação de Sites, Lojas Virtuais e Aplicativos",
          },
        },
      ],
    },
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${MULTIVUS_BUSINESS.url}/#website`,
    url: MULTIVUS_BUSINESS.url,
    name: MULTIVUS_BUSINESS.name,
    description:
      "Loja de informática, assistência técnica de computadores, notebooks e impressoras em Santa Juliana - MG.",
    inLanguage: "pt-BR",
    publisher: { "@id": `${MULTIVUS_BUSINESS.url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: `${MULTIVUS_BUSINESS.url}/produtos?busca={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}

export function LocalFaqSchema() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: LOCAL_FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  )
}
