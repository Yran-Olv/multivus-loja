import { sql } from "@/lib/db"
import type { Software } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, CheckCircle2, Laptop, HardDrive, Cpu, Monitor, Images, Sparkles, ArrowLeft } from "lucide-react"
import * as Icons from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SoftwareRequestForm } from "@/components/software-request-form"
import { MULTIVUS_BUSINESS } from "@/components/local-seo-schema"

export const dynamic = "force-dynamic"

async function getSoftware(id: string) {
  try {
    if (!sql) {
      return null
    }
    const result = (await sql!`
      SELECT * FROM softwares WHERE id = ${id} AND is_active = true LIMIT 1
    `) as unknown as Software[]
    return result[0] || null
  } catch (error) {
    console.error("[Software] Error fetching software:", error)
    return null
  }
}

function getIconComponent(iconName: string | null) {
  if (!iconName) return Icons.Code2
  const IconComponent = Icons[iconName as keyof typeof Icons] as any
  return IconComponent || Icons.Code2
}

export default async function SoftwareDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const software = await getSoftware(id)

  if (!software) {
    notFound()
  }

  const Icon = getIconComponent(software.icon)
  const requirements = software.system_requirements || {}
  const screenshots = Array.isArray(software.screenshots) ? software.screenshots : []

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="hero-gradient border-b border-border py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Link
              href="/softwares"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0044BB] hover:underline mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar para Softwares
            </Link>
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="p-5 bg-[#EFF6FF] border border-[#DBEAFE] rounded-2xl">
                <Icon className="h-14 w-14 text-[#0044BB]" />
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-3xl md:text-4xl font-extrabold text-[#0A1D56]">{software.name}</h1>
                  {software.is_free ? (
                    <Badge className="bg-green-100 text-green-800 border-green-200">Grátis</Badge>
                  ) : (
                    <Badge className="bg-[#ECFDF5] text-[#166534] border border-[#BBF7D0]">
                      <Sparkles className="mr-1 h-3 w-3" />
                      Menor Mensalidade da Internet (1º Ano)
                    </Badge>
                  )}
                </div>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {software.short_description || software.description || "Sem descrição disponível"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {software.version && <Badge variant="outline">v{software.version}</Badge>}
                  {software.platform && <Badge variant="outline">{software.platform}</Badge>}
                  {software.category && <Badge variant="outline">{software.category}</Badge>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Galeria de Prints Reais */}
            {screenshots.length > 0 && (
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#0A1D56]">
                    <Images className="h-5 w-5 text-[#0044BB]" />
                    Telas Reais do Sistema em Produção ({screenshots.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {screenshots.map((src, idx) => (
                      <a
                        key={src}
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block overflow-hidden rounded-xl border border-border bg-slate-100 shadow-xs hover:border-primary/50 transition-all"
                      >
                        <img
                          src={src}
                          alt={`${software.name} - Tela real ${idx + 1}`}
                          className="w-full aspect-[16/10] object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </a>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">
                    Clique em qualquer tela para abrir o print real em tamanho original.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Description */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-[#0A1D56]">Sobre o Software</CardTitle>
              </CardHeader>
              <CardContent>
                {software.description ? (
                  <p className="text-slate-600 leading-relaxed whitespace-pre-line">{software.description}</p>
                ) : (
                  <p className="text-muted-foreground leading-relaxed italic">
                    Descrição não disponível. Entre em contato para mais informações.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Features */}
            {software.features && software.features.length > 0 && (
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-[#0A1D56]">Funcionalidades Inclusas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {software.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-[#0044BB] mt-0.5 shrink-0" />
                        <span className="text-slate-600 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* System Requirements */}
            {Object.keys(requirements).length > 0 && (
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-[#0A1D56]">Requisitos do Sistema</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {requirements.os && (
                      <div className="flex items-start gap-3">
                        <Laptop className="h-5 w-5 text-[#0044BB] mt-0.5" />
                        <div>
                          <p className="font-medium text-[#0A1D56]">Sistema Operacional / Acesso</p>
                          <p className="text-sm text-slate-600">{requirements.os}</p>
                        </div>
                      </div>
                    )}
                    {requirements.processor && (
                      <div className="flex items-start gap-3">
                        <Cpu className="h-5 w-5 text-[#0044BB] mt-0.5" />
                        <div>
                          <p className="font-medium text-[#0A1D56]">Processador</p>
                          <p className="text-sm text-slate-600">{requirements.processor}</p>
                        </div>
                      </div>
                    )}
                    {requirements.ram && (
                      <div className="flex items-start gap-3">
                        <Monitor className="h-5 w-5 text-[#0044BB] mt-0.5" />
                        <div>
                          <p className="font-medium text-[#0A1D56]">Memória RAM</p>
                          <p className="text-sm text-slate-600">{requirements.ram}</p>
                        </div>
                      </div>
                    )}
                    {requirements.storage && (
                      <div className="flex items-start gap-3">
                        <HardDrive className="h-5 w-5 text-[#0044BB] mt-0.5" />
                        <div>
                          <p className="font-medium text-[#0A1D56]">Armazenamento</p>
                          <p className="text-sm text-slate-600">{requirements.storage}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Purchase/Download Card */}
            <Card className="card-glow border-primary/30">
              <CardHeader>
                <CardTitle className="text-center text-[#0A1D56]">
                  {software.is_free ? "Download Gratuito" : "Assinatura Mensal"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!software.is_free && software.price && (
                  <div className="text-center py-4 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] px-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0044BB] mb-1">
                      Oferta de Captação · 1º Ano
                    </p>
                    <p className="text-4xl font-extrabold text-[#0A1D56]">
                      R$ {Number(software.price).toFixed(2).replace(".", ",")}
                      <span className="text-base font-semibold text-slate-500">/mês</span>
                    </p>
                    <p className="text-xs font-medium text-[#166534] mt-1.5">
                      Valor promocional garantido durante todo o 1º ano
                    </p>
                  </div>
                )}

                <SoftwareRequestForm
                  softwareId={software.id}
                  softwareName={software.name}
                  softwarePrice={software.price}
                  isFree={software.is_free}
                />

                <a
                  href={`https://wa.me/5534933005932?text=${encodeURIComponent(
                    `Olá! Quero contratar o ${software.name} no valor promocional de 1º ano (R$ ${
                      software.price ? Number(software.price).toFixed(2).replace(".", ",") : ""
                    }/mês).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold">
                    Contratar pelo WhatsApp
                  </Button>
                </a>

                {software.documentation_url && (
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <a href={software.documentation_url} target="_blank" rel="noopener noreferrer">
                      <FileText className="mr-2 h-4 w-4" />
                      Ver Site Oficial / Demo
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Contact Card */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg text-[#0A1D56]">Precisa de Ajuda?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-slate-600">
                  Suporte direto com a equipe da Multivus Informática em Santa Juliana - MG e atendimento remoto para
                  todo o Brasil.
                </p>
                <a href={MULTIVUS_BUSINESS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="block">
                  <Button variant="outline" className="w-full border-primary/30 text-[#0A1D56]">
                    Falar no WhatsApp {MULTIVUS_BUSINESS.phoneDisplay}
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
