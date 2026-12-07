"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Wrench, Menu, ShoppingCart, MapPin, Clock, Phone } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/contexts/CartContext"
import { Badge } from "@/components/ui/badge"
import { GlobalSearch } from "@/components/global-search"
import { MultivusLogo } from "@/components/multivus-logo"
import { MULTIVUS_BUSINESS } from "@/components/local-seo-schema"

export function Header() {
  const { getItemCount } = useCart()
  const itemCount = getItemCount()

  return (
    <header className="sticky top-0 z-50 w-full shadow-xs">
      {/* Barra superior institucional — Identidade Multivus Navy + NAP local */}
      <div className="bg-[#0A1D56] text-blue-100 text-xs border-b border-blue-900/60">
        <div className="container mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={MULTIVUS_BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <MapPin className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />
              <span>
                {MULTIVUS_BUSINESS.streetAddress} – {MULTIVUS_BUSINESS.neighborhood}, {MULTIVUS_BUSINESS.city} - {MULTIVUS_BUSINESS.state}
              </span>
            </a>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-blue-200/90">
              <Clock className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />
              <span>{MULTIVUS_BUSINESS.hoursSummary}</span>
            </span>
          </div>
          <a
            href={MULTIVUS_BUSINESS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#4ADE80] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#4ADE80]" />
            <span>WhatsApp: {MULTIVUS_BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Navegação principal branca limpa */}
      <div className="w-full border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo Oficial Multivus */}
            <Link href="/" className="flex items-center" aria-label="Multivus Informática - Página Inicial">
              <MultivusLogo showSubtitle iconSize={36} />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-5 flex-1 justify-center" aria-label="Navegação principal">
              <GlobalSearch />
              <Link
                href="/"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Início
              </Link>
              <Link
                href="/produtos"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Produtos
              </Link>
              <Link
                href="/servicos"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Serviços
              </Link>
              <Link
                href="/softwares"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Softwares
              </Link>
              <Link
                href="/sobre"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Sobre
              </Link>
              <Link
                href="/contato"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Contato
              </Link>
              <Link
                href="/blog"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Blog
              </Link>
              <Link
                href="/cliente"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Área do Cliente
              </Link>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-2.5">
              <Link href="/carrinho" className="relative" aria-label="Carrinho de compras">
                <Button variant="outline" size="icon" className="border-slate-300 text-slate-700 hover:border-primary hover:text-primary">
                  <ShoppingCart className="h-4 w-4" />
                  {itemCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-primary text-white">
                      {itemCount}
                    </Badge>
                  )}
                </Button>
              </Link>
              <Link href="/solicitar-servico">
                <Button className="bg-primary hover:bg-[#003594] text-white shadow-sm">
                  <Wrench className="mr-2 h-4 w-4" />
                  Solicitar Assistência
                </Button>
              </Link>
            </div>

            {/* Mobile Menu */}
            <div className="flex lg:hidden items-center gap-2">
              <Link href="/carrinho" className="relative" aria-label="Carrinho">
                <Button variant="outline" size="icon" className="border-slate-300">
                  <ShoppingCart className="h-4 w-4" />
                  {itemCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                      {itemCount}
                    </Badge>
                  )}
                </Button>
              </Link>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Abrir menu">
                    <Menu className="h-5 w-5 text-[#0A1D56]" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-white">
                  <div className="mt-4 pb-4 border-b border-border">
                    <MultivusLogo showSubtitle iconSize={34} />
                  </div>
                  <nav className="flex flex-col gap-3.5 mt-6">
                    <Link href="/" className="text-base font-medium text-slate-800 hover:text-primary transition-colors">
                      Início
                    </Link>
                    <Link href="/produtos" className="text-base font-medium text-slate-800 hover:text-primary transition-colors">
                      Produtos
                    </Link>
                    <Link href="/servicos" className="text-base font-medium text-slate-800 hover:text-primary transition-colors">
                      Serviços
                    </Link>
                    <Link href="/softwares" className="text-base font-medium text-slate-800 hover:text-primary transition-colors">
                      Softwares
                    </Link>
                    <Link href="/sobre" className="text-base font-medium text-slate-800 hover:text-primary transition-colors">
                      Sobre
                    </Link>
                    <Link href="/contato" className="text-base font-medium text-slate-800 hover:text-primary transition-colors">
                      Contato
                    </Link>
                    <Link href="/blog" className="text-base font-medium text-slate-800 hover:text-primary transition-colors">
                      Blog
                    </Link>
                    <Link href="/cliente" className="text-base font-medium text-slate-800 hover:text-primary transition-colors">
                      Área do Cliente
                    </Link>
                    <a
                      href={MULTIVUS_BUSINESS.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4"
                    >
                      <Button className="w-full bg-[#16A34A] hover:bg-[#15803D] text-white">
                        <Phone className="mr-2 h-4 w-4" />
                        WhatsApp {MULTIVUS_BUSINESS.phoneDisplay}
                      </Button>
                    </a>
                    <Link href="/solicitar-servico">
                      <Button className="w-full bg-primary hover:bg-[#003594] text-white">
                        <Wrench className="mr-2 h-4 w-4" />
                        Solicitar Assistência
                      </Button>
                    </Link>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
