import { sql } from "@/lib/db"
import type { Software } from "@/lib/db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, CheckCircle2, Sparkles, ArrowRight } from "lucide-react"
import * as Icons from "lucide-react"
import Link from "next/link"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Softwares Multivus com Prints Reais e Menor Mensalidade da Internet",
  description:
    "Conheça os softwares desenvolvidos pela Multivus Informática: Multivus CRM, MultivusOS, Multivus Atendimento, Multivus Barber, Multivus Delivery, Achadinhos e Enxoval de Casamento. Mensalidade promocional no 1º ano.",
  alternates: { canonical: "/softwares" },
}

async function getSoftware() {
  try {
    if (!sql) {
      console.warn("[Softwares] Database not available, returning empty list")
      return []
    }
    const result = await sql!<Software[]>`
      SELECT * FROM softwares 
      WHERE is_active = true 
      ORDER BY is_featured DESC, id ASC
    `
    return result
  } catch (error) {
    console.error("[Softwares] Error fetching software:", error)
    return []
  }
}

function getIconComponent(iconName: string | null) {
  if (!iconName) return Icons.Code2
  const IconComponent = Icons[iconName as keyof typeof Icons] as any
  return IconComponent || Icons.Code2
}

function SoftwareCard({ software }: { software: Software }) {
  const Icon = getIconComponent(software.icon)
  const coverImage = Array.isArray(software.screenshots) && software.screenshots.length > 0 ? software.screenshots[0] : null

  return (
    <Card className="card-glow flex flex-col overflow-hidden">
      {coverImage && (
        <Link href={`/softwares/${software.id}`} className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-slate-100">
          <img
            src={coverImage}
            alt={`Tela real do sistema ${software.name}`}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {software.category && (
              <Badge className="bg-[#0A1D56]/90 text-white border-0 text-[11px] font-semibold">
                {software.category}
              </Badge>
            )}
          </div>
          {software.screenshots && software.screenshots.length > 1 && (
            <Badge className="absolute bottom-2.5 right-2.5 bg-white/95 text-[#0A1D56] border border-slate-200 text-[11px] font-semibold">
              {software.screenshots.length} telas reais
            </Badge>
          )}
        </Link>
      )}

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="p-2.5 bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl">
            <Icon className="h-6 w-6 text-[#0044BB]" />
          </div>
          <div className="flex flex-wrap gap-1.5 justify-end">
            {software.version && (
              <Badge variant="outline" className="text-xs border-slate-300 text-slate-600">
                v{software.version}
              </Badge>
            )}
            {software.is_free ? (
              <Badge className="bg-green-100 text-green-800 border-green-200">Grátis</Badge>
            ) : (
              <Badge className="bg-[#ECFDF5] text-[#166534] border border-[#BBF7D0] text-[11px] font-semibold">
                1º Ano Promo
              </Badge>
            )}
          </div>
        </div>
        <CardTitle className="text-xl text-[#0A1D56]">{software.name}</CardTitle>
        <CardDescription className="mt-1.5 text-slate-600 leading-relaxed">
          {software.short_description || software.description || "Sem descrição disponível"}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col gap-4 pt-0">
        {software.features && software.features.length > 0 && (
          <div className="space-y-1.5">
            {software.features.slice(0, 4).map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-[#0044BB] mt-0.5 shrink-0" />
                <span className="text-slate-600">{feature}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-border">
          <div className="flex items-end justify-between gap-2 mb-3">
            <div>
              <span className="text-xs font-medium text-slate-500 block">{software.platform}</span>
              {!software.is_free && software.price && (
                <span className="text-[11px] font-semibold text-[#16A34A]">
                  Valor promocional no 1º ano
                </span>
              )}
            </div>
            {!software.is_free && software.price && (
              <div className="text-right">
                <span className="text-2xl font-extrabold text-[#0044BB]">
                  R$ {Number(software.price).toFixed(2).replace(".", ",")}
                </span>
                <span className="text-xs font-semibold text-slate-500">/mês</span>
              </div>
            )}
          </div>
          <Link href={`/softwares/${software.id}`} className="block">
            <Button className="w-full bg-primary hover:bg-[#003594] text-white font-semibold">
              Ver Prints Reais e Contratar
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

export default async function SoftwaresPage() {
  const softwareList = await getSoftware()
  const featuredSoftware = softwareList.filter((s) => s.is_featured)
  const otherSoftware = softwareList.filter((s) => !s.is_featured)

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="hero-gradient border-b border-border py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <Badge className="bg-[#EFF6FF] text-[#0044BB] border border-[#BFDBFE] px-3 py-1">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              Sistemas Próprios Multivus · Menor Mensalidade da Internet no 1º Ano
            </Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0A1D56] text-balance">
              Nossos <span className="text-primary">Softwares</span> em Produção
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Sistemas reais desenvolvidos pela Multivus Informática com telas reais, suporte direto no WhatsApp e{" "}
              <strong className="text-[#0A1D56]">mensalidades promocionais de lançamento no 1º ano</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Software */}
      {featuredSoftware.length > 0 && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 mb-8">
              <Star className="h-6 w-6 text-[#0044BB]" />
              <h2 className="text-3xl font-bold text-[#0A1D56]">Principais Sistemas</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredSoftware.map((software) => (
                <SoftwareCard key={software.id} software={software} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Software */}
      {otherSoftware.length > 0 && (
        <section className="py-16 bg-[#EFF6FF]/60 border-t border-[#DBEAFE]">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#0A1D56] mb-8">Mais Soluções Multivus</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherSoftware.map((software) => (
                <SoftwareCard key={software.id} software={software} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Empty State */}
      {softwareList.length === 0 && (
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 text-center">
            <p className="text-muted-foreground text-lg">Nenhum software disponível no momento.</p>
          </div>
        </section>
      )}
    </div>
  )
}
