import Link from "next/link"
import { Instagram, Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react"
import { MultivusLogo } from "@/components/multivus-logo"
import { MULTIVUS_BUSINESS } from "@/components/local-seo-schema"

export function Footer() {
  return (
    <footer className="mv-navy-gradient text-blue-100 border-t border-blue-900">
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center">
              <MultivusLogo showSubtitle inverted iconSize={40} />
            </Link>
            <p className="text-sm text-blue-100/85 leading-relaxed">
              Loja de informática e assistência técnica especializada em{" "}
              <strong className="text-white">Santa Juliana - MG</strong>. {MULTIVUS_BUSINESS.slogan}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={MULTIVUS_BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Multivus Informática"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-[#0088FF] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={MULTIVUS_BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Multivus Informática no Google Maps"
                className="inline-flex h-9 items-center gap-1.5 px-3 rounded-lg bg-white/10 text-xs font-medium text-white hover:bg-[#0088FF] transition-colors"
              >
                <MapPin className="h-3.5 w-3.5" />
                Google Maps
                <ExternalLink className="h-3 w-3 opacity-80" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Navegação</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/produtos" className="text-blue-200/85 hover:text-white transition-colors">
                  Loja de Produtos e Peças
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="text-blue-200/85 hover:text-white transition-colors">
                  Assistência Técnica
                </Link>
              </li>
              <li>
                <Link href="/softwares" className="text-blue-200/85 hover:text-white transition-colors">
                  Softwares e Automação
                </Link>
              </li>
              <li>
                <Link href="/solicitar-servico" className="text-blue-200/85 hover:text-white transition-colors">
                  Solicitar Orçamento
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-blue-200/85 hover:text-white transition-colors">
                  Blog de Tecnologia
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-blue-200/85 hover:text-white transition-colors">
                  Sobre a Multivus
                </Link>
              </li>
            </ul>
          </div>

          {/* Services (Local SEO keywords) */}
          <div>
            <h3 className="font-semibold text-white mb-4">Serviços em Santa Juliana - MG</h3>
            <ul className="space-y-2.5 text-sm text-blue-200/85">
              <li>
                <Link href="/loja-de-informatica-santa-juliana-mg" className="hover:text-white transition-colors">
                  Loja de Informática em Santa Juliana - MG
                </Link>
              </li>
              <li>
                <Link href="/assistencia-tecnica-santa-juliana-mg" className="hover:text-white transition-colors">
                  Assistência Técnica em Santa Juliana - MG
                </Link>
              </li>
              <li>Manutenção de Notebooks e Computadores</li>
              <li>Manutenção de Impressoras</li>
              <li>Criação de Sites e Aplicativos</li>
              <li>Automação de WhatsApp e Chatbots</li>
            </ul>
          </div>

          {/* Contact / NAP */}
          <div>
            <h3 className="font-semibold text-white mb-4">Atendimento e Endereço</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={MULTIVUS_BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-blue-100 hover:text-[#4ADE80] transition-colors font-medium"
                >
                  <Phone className="h-4 w-4 mt-0.5 text-[#4ADE80] shrink-0" />
                  <span>{MULTIVUS_BUSINESS.phoneDisplay} (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${MULTIVUS_BUSINESS.email}`}
                  className="flex items-start gap-2.5 text-blue-200/90 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 mt-0.5 text-[#38BDF8] shrink-0" />
                  <span>{MULTIVUS_BUSINESS.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={MULTIVUS_BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-blue-200/90 hover:text-white transition-colors"
                >
                  <MapPin className="h-4 w-4 mt-0.5 text-[#38BDF8] shrink-0" />
                  <span>
                    {MULTIVUS_BUSINESS.streetAddress} – {MULTIVUS_BUSINESS.neighborhood}
                    <br />
                    {MULTIVUS_BUSINESS.city} - {MULTIVUS_BUSINESS.state}, CEP {MULTIVUS_BUSINESS.postalCode}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-blue-200/90">
                <Clock className="h-4 w-4 mt-0.5 text-[#38BDF8] shrink-0" />
                <span>{MULTIVUS_BUSINESS.hoursSummary}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-blue-200/80">
          <p>
            © 2022–{new Date().getFullYear()} Multivus Informática — Loja de Informática em Santa Juliana - MG. Todos os direitos reservados.
          </p>
          <p>Atendendo Santa Juliana, Nova Ponte, Perdizes, Pedrinópolis, Araxá e região.</p>
        </div>
      </div>
    </footer>
  )
}
