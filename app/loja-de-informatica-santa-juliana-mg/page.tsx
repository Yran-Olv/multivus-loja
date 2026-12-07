import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Phone,
  Clock,
  ShoppingCart,
  Wrench,
  Laptop,
  Printer,
  Cpu,
  Globe,
  MessageSquare,
  CheckCircle2,
  ExternalLink,
} from "lucide-react"
import { MULTIVUS_BUSINESS } from "@/components/local-seo-schema"

export const metadata: Metadata = {
  title: "Loja de Informática em Santa Juliana - MG | Multivus Informática",
  description:
    "Procurando loja de informática em Santa Juliana - MG? A Multivus Informática oferece peças, SSD, memória RAM, periféricos, manutenção de notebooks, computadores e impressoras. R. Hélio Antônio da Cunha, 615 – (34) 93300-5932.",
  alternates: {
    canonical: "/loja-de-informatica-santa-juliana-mg",
  },
}

const HIGHLIGHTS = [
  {
    icon: Cpu,
    title: "Peças, SSDs, Memórias e Periféricos",
    description:
      "SSDs NVMe e SATA, memórias RAM DDR3/DDR4/DDR5, fontes, teclados, mouses, cabos, roteadores e acessórios com garantia em Santa Juliana - MG.",
  },
  {
    icon: Laptop,
    title: "Assistência Técnica de Computadores e Notebooks",
    description:
      "Formatação com backup, limpeza completa com pasta térmica de qualidade, troca de tela, teclado, bateria e upgrades que deixam o PC muito mais rápido.",
  },
  {
    icon: Printer,
    title: "Manutenção de Impressoras em Santa Juliana",
    description:
      "Atendimento especializado em impressoras Epson, HP, Canon e Brother (tanque de tinta, jato de tinta e laser) para residências e escritórios.",
  },
  {
    icon: MessageSquare,
    title: "Automação de WhatsApp e Sistemas para Empresas",
    description:
      "Multivus OS, chatbot e multiatendimento no WhatsApp, além de criação de sites e lojas virtuais para negócios em Santa Juliana e região.",
  },
]

export default function LojaInformaticaSantaJulianaPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: MULTIVUS_BUSINESS.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Loja de Informática em Santa Juliana - MG",
        item: `${MULTIVUS_BUSINESS.url}/loja-de-informatica-santa-juliana-mg`,
      },
    ],
  }

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="hero-gradient border-b border-border py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-5xl text-center space-y-6">
          <Badge className="bg-[#EFF6FF] text-[#0044BB] border border-[#BFDBFE] px-3 py-1">
            <MapPin className="mr-1.5 h-3.5 w-3.5" />
            Santa Juliana - MG · Bairro Horácio Ferreira
          </Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#0A1D56] leading-tight text-balance">
            Loja de Informática em <span className="text-primary">Santa Juliana - MG</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            A <strong className="text-[#0A1D56]">Multivus Informática</strong> é a sua loja completa de tecnologia em
            Santa Juliana - MG: peças, periféricos, upgrades, manutenção de notebooks, computadores e impressoras,
            criação de sites e automação de WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <a href={MULTIVUS_BUSINESS.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="w-full sm:w-auto bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold">
                <Phone className="mr-2 h-5 w-5" />
                WhatsApp {MULTIVUS_BUSINESS.phoneDisplay}
              </Button>
            </a>
            <Link href="/produtos">
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-[#003594] text-white font-semibold">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Ver Catálogo de Produtos
              </Button>
            </Link>
            <Link href="/solicitar-servico">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white border-primary/30 text-[#0A1D56]">
                <Wrench className="mr-2 h-5 w-5 text-primary" />
                Solicitar Assistência
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-[#0A1D56] text-center mb-10">
            O que você encontra na Multivus Informática em Santa Juliana
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <Card key={item.title} className="card-glow">
                  <CardHeader>
                    <div className="p-3 bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl w-fit mb-3">
                      <Icon className="h-7 w-7 text-[#0044BB]" />
                    </div>
                    <CardTitle className="text-[#0A1D56]">{item.title}</CardTitle>
                    <CardDescription className="text-slate-600 leading-relaxed pt-1">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#EFF6FF]/70 border-t border-[#DBEAFE]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mv-navy-gradient rounded-2xl p-8 text-white space-y-5">
            <h2 className="text-2xl md:text-3xl font-bold">Onde fica a Multivus Informática em Santa Juliana - MG?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-blue-100">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Endereço</strong>
                  {MULTIVUS_BUSINESS.streetAddress} – {MULTIVUS_BUSINESS.neighborhood}, {MULTIVUS_BUSINESS.city} -{" "}
                  {MULTIVUS_BUSINESS.state}, CEP {MULTIVUS_BUSINESS.postalCode}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="h-5 w-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Horário de Atendimento</strong>
                  {MULTIVUS_BUSINESS.hoursSummary}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={MULTIVUS_BUSINESS.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white">
                  Abrir no Google Maps
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <Link href="/assistencia-tecnica-santa-juliana-mg">
                <Button variant="secondary" className="bg-white text-[#0A1D56] hover:bg-blue-50">
                  <Globe className="mr-2 h-4 w-4 text-primary" />
                  Ver Assistência Técnica em Santa Juliana
                </Button>
              </Link>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-xs text-blue-200">
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#4ADE80]" /> Pagamento via Pix, Cartão e Dinheiro
              </li>
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#4ADE80]" /> Garantia em serviços e peças
              </li>
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#4ADE80]" /> Atendimento rápido pelo WhatsApp
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
