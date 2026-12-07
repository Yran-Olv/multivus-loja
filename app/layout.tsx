import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { AppShell } from "@/components/app-shell"
import { LocalSeoSchema } from "@/components/local-seo-schema"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

const SITE_URL = "https://multivus.shop"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Multivus Informática | Loja de Informática e Assistência Técnica em Santa Juliana - MG",
    template: "%s | Multivus Informática - Santa Juliana MG",
  },
  description:
    "Loja de informática e assistência técnica especializada em Santa Juliana - MG. Manutenção de computadores, notebooks e impressoras, upgrades SSD/RAM, venda de peças, criação de sites e automação de WhatsApp. R. Hélio Antônio da Cunha, 615 – (34) 93300-5932.",
  keywords: [
    "loja de informática em Santa Juliana MG",
    "loja de informática Santa Juliana",
    "assistência técnica informática Santa Juliana MG",
    "manutenção de computadores Santa Juliana MG",
    "manutenção de notebooks Santa Juliana MG",
    "manutenção de impressoras Santa Juliana MG",
    "formatação de computador Santa Juliana",
    "upgrade SSD Santa Juliana MG",
    "venda de peças e periféricos Santa Juliana",
    "criação de sites Santa Juliana MG",
    "automação WhatsApp Santa Juliana MG",
    "Multivus Informática",
    "Multivus Informática Santa Juliana",
  ],
  authors: [{ name: "Multivus Informática", url: SITE_URL }],
  creator: "Multivus Informática",
  publisher: "Multivus Informática",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "rdSCxfxx3mm178k-l_kvVglKp0cmr7grEH8yWWKC8iA",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Multivus Informática",
    title: "Multivus Informática | Loja de Informática e Assistência Técnica em Santa Juliana - MG",
    description:
      "Referência em informática em Santa Juliana - MG: manutenção de notebooks, computadores e impressoras, venda de peças, criação de sites e automação de WhatsApp. Fale no (34) 93300-5932.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Multivus Informática | Loja de Informática em Santa Juliana - MG",
    description:
      "Assistência técnica de computadores, notebooks e impressoras, venda de peças, criação de sites e automação de WhatsApp em Santa Juliana - MG.",
  },
  other: {
    "geo.region": "BR-MG",
    "geo.placename": "Santa Juliana",
    "geo.position": "-19.3089;-47.5236",
    ICBM: "-19.3089, -47.5236",
  },
  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased bg-background text-foreground" suppressHydrationWarning>
        <LocalSeoSchema />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
