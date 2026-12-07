import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Wrench,
  Laptop,
  Printer,
  HardDrive,
  ShieldCheck,
  Wifi,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react"
import { MULTIVUS_BUSINESS } from "@/components/local-seo-schema"

export const metadata: Metadata = {
  title: "Assistência Técnica de Informática em Santa Juliana - MG | Multivus",
  description:
    "Assistência técnica de computadores, notebooks e impressoras em Santa Juliana - MG. Formatação, limpeza preventiva, upgrade SSD/RAM e suporte para empresas. WhatsApp (34) 93300-5932.",
  alternates: {
    canonical: "/assistencia-tecnica-santa-juliana-mg",
  },
}

const REPAIR_SERVICES = [
  {
    icon: Laptop,
    title: "Conserto e Manutenção de Notebooks",
    description:
      "Troca de tela, teclado, bateria, dobradiça, limpeza interna, troca de pasta térmica e diagnóstico de placa-mãe.",
  },
  {
    icon: HardDrive,
    title: "Formatação e Upgrade de SSD / RAM",
    description:
      "Deixe seu computador ou notebook até 5x mais rápido com SSD NVMe/SATA, instalação limpa do Windows e backup seguro dos seus arquivos.",
  },
  {
    icon: Printer,
    title: "Conserto de Impressoras",
    description:
      "Manutenção de impressoras tanque de tinta, jato de tinta e laser (Epson, HP, Canon, Brother): desentupimento, reset de almofadas e tracionador.",
  },
  {
    icon: ShieldCheck,
    title: "Remoção de Vírus e Otimização",
    description:
      "Limpeza de malwares, lentidão, travamentos, erros de sistema e proteção para uso doméstico ou corporativo.",
  },
  {
    icon: Wifi,
    title: "Redes, Wi-Fi e Suporte para Empresas",
    description:
      "Configuração de roteadores, cabeamento, compartilhamento de arquivos e impressoras em rede, além de suporte remoto ágil.",
  },
  {
    icon: Wrench,
    title: "Montagem de PCs Sob Medida",
    description:
      "Montagem profissional de computadores para escritório, estudos, engenharia ou games com organização de cabos e teste de estabilidade.",
  },
]

export default function AssistenciaTecnicaSantaJulianaPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: MULTIVUS_BUSINESS.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Assistência Técnica em Santa Juliana - MG",
        item: `${MULTIVUS_BUSINESS.url}/assistencia-tecnica-santa-juliana-mg`,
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
            <Wrench className="mr-1.5 h-3.5 w-3.5" />
            Assistência Técnica Especializada · Santa Juliana - MG
          </Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#0A1D56] leading-tight text-balance">
            Assistência Técnica de Computadores, Notebooks e Impressoras em{" "}
            <span className="text-primary">Santa Juliana - MG</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Diagnóstico transparente, orçamento rápido pelo WhatsApp e garantia em todos os serviços. Atendemos
            residências e empresas em Santa Juliana e toda a região.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <a href={MULTIVUS_BUSINESS.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="w-full sm:w-auto bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold">
                <Phone className="mr-2 h-5 w-5" />
                Orçamento no WhatsApp {MULTIVUS_BUSINESS.phoneDisplay}
              </Button>
            </a>
            <Link href="/solicitar-servico">
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-[#003594] text-white font-semibold">
                Abrir Chamado Online
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-[#0A1D56] text-center mb-10">
            Serviços de Manutenção em Santa Juliana - MG
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REPAIR_SERVICES.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.title} className="card-glow">
                  <CardHeader>
                    <div className="p-3 bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl w-fit mb-3">
                      <Icon className="h-7 w-7 text-[#0044BB]" />
                    </div>
                    <CardTitle className="text-lg text-[#0A1D56]">{service.title}</CardTitle>
                    <CardDescription className="text-slate-600 leading-relaxed pt-1">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#EFF6FF]/70 border-t border-[#DBEAFE]">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0A1D56]">
            Atendimento presencial em Santa Juliana - MG
          </h2>
          <p className="text-slate-600 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:text-base">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary" />
              {MULTIVUS_BUSINESS.streetAddress} – {MULTIVUS_BUSINESS.neighborhood}, Santa Juliana - MG
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-primary" />
              {MULTIVUS_BUSINESS.hoursSummary}
            </span>
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/loja-de-informatica-santa-juliana-mg">
              <Button variant="outline" className="bg-white border-primary/30 text-[#0A1D56]">
                Conheça a Loja de Informática
              </Button>
            </Link>
            <Link href="/servicos">
              <Button className="bg-primary hover:bg-[#003594] text-white">
                Ver Lista Completa de Serviços
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
