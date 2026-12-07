import { ImageResponse } from "next/og"

export const alt = "Multivus Informática — Loja de Informática e Assistência Técnica em Santa Juliana - MG"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #FFFFFF 0%, #EFF6FF 65%, #DBEAFE 100%)",
          padding: "56px",
          border: "14px solid #0044BB",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Brand + Location Pill */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "76px",
                height: "76px",
                borderRadius: "18px",
                background: "linear-gradient(135deg, #0077FF 0%, #0044BB 55%, #0A1D56 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: "48px",
                fontWeight: 900,
              }}
            >
              M
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "40px", fontWeight: 900, color: "#0A1D56", letterSpacing: "-1px" }}>
                MULTIVUS
              </span>
              <span style={{ fontSize: "16px", fontWeight: 700, color: "#0044BB", letterSpacing: "5px" }}>
                INFORMÁTICA
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              background: "#0A1D56",
              color: "#FFFFFF",
              padding: "12px 24px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            Santa Juliana - MG
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "52px", fontWeight: 900, color: "#0A1D56", lineHeight: 1.12 }}>
            Loja de Informática e Assistência Técnica em Santa Juliana - MG
          </div>
          <div style={{ fontSize: "24px", color: "#334155", fontWeight: 500 }}>
            Manutenção de Notebooks, Computadores e Impressoras · Peças · Sites & Automação de WhatsApp
          </div>
        </div>

        {/* Bottom Contact Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#0A1D56",
            color: "#FFFFFF",
            borderRadius: "20px",
            padding: "22px 32px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "999px",
                background: "#22C55E",
              }}
            />
            <span style={{ fontSize: "30px", fontWeight: 800 }}>WhatsApp: (34) 93300-5932</span>
          </div>
          <span style={{ fontSize: "22px", color: "#93C5FD", fontWeight: 600 }}>multivus.shop</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
