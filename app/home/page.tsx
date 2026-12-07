import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Wrench,
  ShoppingCart,
  Shield,
  Zap,
  Award,
  ArrowRight,
  Laptop,
  Printer,
  Globe,
  Cpu,
  Wifi,
  Monitor,
  MessageSquare,
  Code,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
} from "lucide-react"
import { MultivusLogo } from "@/components/multivus-logo"
import {
  MULTIVUS_BUSINESS,
  LOCAL_FAQ_ITEMS,
  LocalFaqSchema,
} from "@/components/local-seo-schema"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

const SERVICES = [
  {
    icon: Laptop,
    title: "Manutenção de Notebooks e Computadores",
    description:
      "Formatação com backup, limpeza preventiva, troca de pasta térmica, reparo de placa, telas, teclados e upgrades de SSD e memória RAM.",
  },
  {
    icon: Printer,
    title: "Manutenção de Impressoras",
    description:
      "Assistência técnica em impressoras jato de tinta, tanque de tinta e laser: desentupimento de cabeça, tracionador, reset e revisão completa.",
  },
  {
    icon: Globe,
    title: "Criação de Sites e Aplicativos",
    description:
      "Sites institucionais rápidos, lojas virtuais com Pix e aplicativos profissionais preparados para aparecer no topo do Google.",
  },
  {
    icon: MessageSquare,
    title: "Automação de WhatsApp",
    description:
      "Chatbot inteligente, multiatendimento no mesmo número, filas por setor e vendas automatizadas para empresas de Santa Juliana e região.",
  },
  {
    icon: Cpu,
    title: "Peças, Periféricos e Upgrades",
    description:
      "SSDs, memórias RAM, fontes, cabos, teclados, mouses, roteadores e montagem de PCs sob medida para trabalho, estudo ou games.",
  },
  {
    icon: Wifi,
    title: "Redes e Suporte para Empresas",
    description:
      "Configuração de Wi-Fi corporativo, compartilhamento de impressoras, servidores locais e suporte técnico presencial ou remoto.",
  },
]

const REGION_CITIES = [
  "Santa Juliana - MG",
  "Nova Ponte - MG",
  "Perdizes - MG",
  "Pedrinópolis - MG",
  "Araxá - MG",
  "Uberaba - MG",
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <LocalFaqSchema />

      {/* Hero Section — Identidade Multivus Informática (Branco + Azul Royal + Marinho) */}
      <section className="hero-gradient relative overflow-hidden border-b border-border py-16 md:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
        <div className="container relative mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Coluna principal com H1 focado em SEO Local */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <Badge className="bg-[#EFF6FF] text-[#0A1D56] border border-[#BFDBFE] hover:bg-[#DBEAFE] px-3 py-1 text-xs font-semibold">
                  <MapPin className="mr-1.5 h-3.5 w-3.5 text-[#0044BB]" />
                  Santa Juliana - MG · Bairro Horácio Ferreira
                </Badge>
                <Badge className="bg-[#ECFDF5] text-[#166534] border border-[#BBF7D0] hover:bg-[#DCFCE7] px-3 py-1 text-xs font-semibold">
                  <Clock className="mr-1.5 h-3.5 w-3.5 text-[#16A34A]" />
                  Seg–Sex 7h–19h · Sáb 7h–15h
                </Badge>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-[#0A1D56] leading-[1.12] text-balance">
                Loja de Informática e{" "}
                <span className="bg-gradient-to-r from-[#0044BB] via-[#0077FF] to-[#0891B2] bg-clip-text text-transparent">
                  Assistência Técnica
                </span>{" "}
                em Santa Juliana - MG
              </h1>

              <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 text-pretty">
                Na <strong className="text-[#0A1D56]">Multivus Informática</strong> você encontra manutenção de{" "}
                <strong className="text-slate-800">notebooks, computadores e impressoras</strong>, venda de peças e
                periféricos, <strong className="text-slate-800">criação de sites</strong> e{" "}
                <strong className="text-slate-800">automação de WhatsApp</strong> para empresas.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start pt-2">
                <a href={MULTIVUS_BUSINESS.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold shadow-md shadow-green-600/20"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    WhatsApp {MULTIVUS_BUSINESS.phoneDisplay}
                  </Button>
                </a>
                <Link href="/solicitar-servico">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-primary hover:bg-[#003594] text-white font-semibold shadow-md shadow-blue-700/20"
                  >
                    <Wrench className="mr-2 h-5 w-5" />
                    Solicitar Assistência
                  </Button>
                </Link>
                <Link href="/produtos">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-[#0044BB]/30 bg-white text-[#0A1D56] hover:bg-[#EFF6FF] hover:border-[#0044BB]"
                  >
                    <ShoppingCart className="mr-2 h-5 w-5 text-[#0044BB]" />
                    Ver Produtos
                  </Button>
                </Link>
              </div>
            </div>

            {/* Cartão Oficial de Identidade Multivus Informática */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border-2 border-[#0044BB]/25 bg-white p-6 sm:p-7 shadow-xl shadow-blue-950/10">
                <div className="flex flex-col items-center text-center pb-5 border-b border-slate-200">
                  <MultivusLogo showSubtitle iconSize={56} />
                  <p className="mt-3 text-xs font-bold tracking-wider uppercase text-[#0044BB]">
                    {MULTIVUS_BUSINESS.slogan}
                  </p>
                </div>

                <ul className="space-y-3.5 py-5">
                  <li className="flex items-center gap-3 text-sm font-semibold text-[#0A1D56]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0044BB]">
                      <Laptop className="h-5 w-5" />
                    </span>
                    Manutenção de Notebooks e Computadores
                  </li>
                  <li className="flex items-center gap-3 text-sm font-semibold text-[#0A1D56]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0044BB]">
                      <Printer className="h-5 w-5" />
                    </span>
                    Manutenção de Impressoras
                  </li>
                  <li className="flex items-center gap-3 text-sm font-semibold text-[#0A1D56]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0044BB]">
                      <Globe className="h-5 w-5" />
                    </span>
                    Criação de Sites, Aplicativos e Automação
                  </li>
                </ul>

                <a
                  href={MULTIVUS_BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#0A1D56] px-4 py-3 text-white hover:bg-[#003594] transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#16A34A] text-white">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="text-left">
                      <div className="text-[11px] text-blue-200 leading-none">Atendimento rápido</div>
                      <div className="text-base font-bold tracking-tight">+55 34 93300-5932</div>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-[#38BDF8]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Indicadores de Confiança */}
      <section className="mv-navy-gradient text-white py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-extrabold text-[#38BDF8]">5+ anos</div>
              <div className="text-xs sm:text-sm text-blue-100/90 mt-1">Experiência em Santa Juliana - MG</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-[#38BDF8]">500+</div>
              <div className="text-xs sm:text-sm text-blue-100/90 mt-1">Clientes e Empresas Atendidos</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-[#38BDF8]">7h às 19h</div>
              <div className="text-xs sm:text-sm text-blue-100/90 mt-1">Horário Estendido (Seg a Sex)</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-[#38BDF8]">100%</div>
              <div className="text-xs sm:text-sm text-blue-100/90 mt-1">Garantia nos Serviços</div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços Especializados em Santa Juliana - MG */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <Badge className="mb-3 bg-[#EFF6FF] text-[#0044BB] border border-[#BFDBFE]">
                Assistência Técnica & Tecnologia
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0A1D56]">
                Serviços de Informática em Santa Juliana - MG
              </h2>
              <p className="text-muted-foreground text-lg mt-2 max-w-2xl">
                Diagnóstico preciso, peças de qualidade e suporte ágil para residências, comércios e empresas.
              </p>
            </div>
            <Link href="/servicos" className="shrink-0">
              <Button variant="outline" className="border-primary/30 text-[#0A1D56] hover:bg-[#EFF6FF]">
                Ver Todos os Serviços
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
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

      {/* Por que escolher a Multivus Informática */}
      <section className="py-20 bg-[#EFF6FF]/70 border-y border-[#DBEAFE]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1D56] mb-3">
              Por que escolher a Multivus Informática?
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Tradição, agilidade e transparência no atendimento de informática em Santa Juliana e região.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="card-glow">
              <CardHeader>
                <div className="p-3 bg-[#0A1D56] text-white rounded-xl w-fit mb-3">
                  <Award className="h-7 w-7 text-[#38BDF8]" />
                </div>
                <CardTitle className="text-[#0A1D56]">Especialistas em Hardware e Software</CardTitle>
                <CardDescription className="text-slate-600">
                  Da manutenção de computadores, notebooks e impressoras até sistemas próprios e automação de WhatsApp.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="card-glow">
              <CardHeader>
                <div className="p-3 bg-[#0A1D56] text-white rounded-xl w-fit mb-3">
                  <Shield className="h-7 w-7 text-[#38BDF8]" />
                </div>
                <CardTitle className="text-[#0A1D56]">Garantia e Orçamento Transparente</CardTitle>
                <CardDescription className="text-slate-600">
                  Você aprova o orçamento antes do serviço e conta com garantia em cada manutenção realizada.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="card-glow">
              <CardHeader>
                <div className="p-3 bg-[#0A1D56] text-white rounded-xl w-fit mb-3">
                  <Zap className="h-7 w-7 text-[#38BDF8]" />
                </div>
                <CardTitle className="text-[#0A1D56]">Atendimento Rápido via WhatsApp</CardTitle>
                <CardDescription className="text-slate-600">
                  Horário estendido das 7h às 19h para não deixar você nem a sua empresa parados.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Softwares MULTIVUS */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <Badge className="mb-3 bg-[#EFF6FF] text-[#0044BB] border border-[#BFDBFE]">
                Desenvolvimento Próprio
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0A1D56]">Softwares MULTIVUS</h2>
              <p className="text-muted-foreground text-lg mt-2">
                Soluções desenvolvidas pela nossa equipe para automatizar e escalar o seu negócio
              </p>
            </div>
            <Link href="/softwares" className="shrink-0">
              <Button variant="outline" className="border-primary/30 text-[#0A1D56] hover:bg-[#EFF6FF]">
                Ver Todos os Softwares
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="card-glow flex flex-col h-full">
              <CardHeader>
                <div className="p-3 bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl w-fit mb-3">
                  <Monitor className="h-8 w-8 text-[#0044BB]" />
                </div>
                <CardTitle className="text-lg text-[#0A1D56]">Multivus OS – Gestão Empresarial</CardTitle>
                <CardDescription className="text-slate-600">
                  Sistema completo para empresas que vendem produtos e prestam serviços.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-2 text-sm text-slate-600 mb-6 flex-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Ordens de Serviço (OS) com PDF e QR Code Pix</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Clientes, estoque, vendas e controle financeiro</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Multiusuários com permissões e relatórios</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Acesso no computador, tablet e celular (PWA)</span>
                  </li>
                </ul>
                <Link href="/contato" className="mt-auto">
                  <Button className="w-full bg-primary hover:bg-[#003594] text-white">
                    Solicitar Demonstração
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="card-glow flex flex-col h-full border-primary/40 ring-1 ring-primary/15">
              <CardHeader>
                <div className="p-3 bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl w-fit mb-3">
                  <MessageSquare className="h-8 w-8 text-[#0044BB]" />
                </div>
                <CardTitle className="text-lg text-[#0A1D56]">Multivus WhatsApp Empresarial</CardTitle>
                <CardDescription className="text-slate-600">
                  Automação de atendimento com chatbot, IA e multiatendimento profissional.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-2 text-sm text-slate-600 mb-6 flex-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Vários atendentes no mesmo número de WhatsApp</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Filas, setores e respostas automáticas 24h</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Catálogo integrado com cobrança Pix automática</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Histórico completo de conversas e tickets</span>
                  </li>
                </ul>
                <Link href="/contato" className="mt-auto">
                  <Button className="w-full bg-primary hover:bg-[#003594] text-white">
                    Quero Automatizar meu WhatsApp
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="card-glow flex flex-col h-full">
              <CardHeader>
                <div className="p-3 bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl w-fit mb-3">
                  <Code className="h-8 w-8 text-[#0044BB]" />
                </div>
                <CardTitle className="text-lg text-[#0A1D56]">Sites, Lojas e Sistemas Sob Medida</CardTitle>
                <CardDescription className="text-slate-600">
                  Desenvolvimento personalizado para a realidade da sua empresa.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-2 text-sm text-slate-600 mb-6 flex-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Sites institucionais otimizados para o Google</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Lojas virtuais com checkout Pix integrado</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Integrações com APIs, ERP e automações</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                    <span>Aplicativos web e sistemas internos</span>
                  </li>
                </ul>
                <Link href="/contato" className="mt-auto">
                  <Button className="w-full bg-primary hover:bg-[#003594] text-white">
                    Fazer Orçamento
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Localização e Área de Atendimento em Santa Juliana - MG (SEO Local) */}
      <section className="py-20 bg-[#EFF6FF]/70 border-y border-[#DBEAFE]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <Badge className="bg-white text-[#0044BB] border border-[#BFDBFE]">
                Onde Estamos
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0A1D56]">
                Visite a Multivus Informática em Santa Juliana - MG
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Atendemos clientes residenciais e empresas em toda a cidade de{" "}
                <strong className="text-[#0A1D56]">Santa Juliana - MG</strong> e cidades vizinhas com rapidez, peças
                selecionadas e atendimento direto pelo WhatsApp.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-white border border-border p-4">
                  <div className="flex items-center gap-2 font-semibold text-[#0A1D56] mb-1">
                    <MapPin className="h-4 w-4 text-[#0044BB]" />
                    Endereço
                  </div>
                  <p className="text-sm text-slate-600">
                    {MULTIVUS_BUSINESS.streetAddress} – {MULTIVUS_BUSINESS.neighborhood}
                    <br />
                    {MULTIVUS_BUSINESS.city} - {MULTIVUS_BUSINESS.state}, CEP {MULTIVUS_BUSINESS.postalCode}
                  </p>
                </div>

                <div className="rounded-xl bg-white border border-border p-4">
                  <div className="flex items-center gap-2 font-semibold text-[#0A1D56] mb-1">
                    <Clock className="h-4 w-4 text-[#0044BB]" />
                    Horário de Funcionamento
                  </div>
                  <p className="text-sm text-slate-600">
                    Segunda a Sexta: 07h às 19h
                    <br />
                    Sábado: 07h às 15h
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                  Região atendida
                </p>
                <div className="flex flex-wrap gap-2">
                  {REGION_CITIES.map((city) => (
                    <Badge
                      key={city}
                      variant="secondary"
                      className="bg-white border border-[#BFDBFE] text-[#0A1D56] font-medium"
                    >
                      {city}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mv-navy-gradient rounded-2xl p-7 text-white shadow-xl space-y-5">
                <h3 className="text-2xl font-bold">Precisa de orçamento agora?</h3>
                <p className="text-blue-100/90 text-sm leading-relaxed">
                  Envie uma mensagem no nosso WhatsApp com o modelo do seu computador, notebook ou impressora e receba
                  orientação rápida da equipe técnica em Santa Juliana - MG.
                </p>
                <div className="space-y-3 pt-1">
                  <a
                    href={MULTIVUS_BUSINESS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button size="lg" className="w-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold">
                      <Phone className="mr-2 h-5 w-5" />
                      Chamar no WhatsApp {MULTIVUS_BUSINESS.phoneDisplay}
                    </Button>
                  </a>
                  <a
                    href={MULTIVUS_BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                    >
                      <MapPin className="mr-2 h-5 w-5" />
                      Como Chegar no Google Maps
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Local — Perguntas Frequentes (Rich Snippets Google) */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <Badge className="mb-3 bg-[#EFF6FF] text-[#0044BB] border border-[#BFDBFE]">
              <HelpCircle className="mr-1.5 h-3.5 w-3.5" />
              Dúvidas Frequentes
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1D56]">
              Perguntas sobre nossa Loja de Informática em Santa Juliana - MG
            </h2>
          </div>

          <div className="space-y-4">
            {LOCAL_FAQ_ITEMS.map((faq) => (
              <Card key={faq.question} className="border-border bg-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base sm:text-lg text-[#0A1D56]">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
