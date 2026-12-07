import React from "react"

interface MultivusLogoProps {
  showSubtitle?: boolean
  inverted?: boolean
  className?: string
  iconSize?: number
}

export function MultivusLogo({
  showSubtitle = false,
  inverted = false,
  className = "",
  iconSize = 38,
}: MultivusLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="mv-left" x1="8" y1="8" x2="26" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#003594" />
            <stop offset="55%" stopColor="#0052CC" />
            <stop offset="100%" stopColor="#0A1D56" />
          </linearGradient>
          <linearGradient id="mv-right" x1="56" y1="8" x2="38" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0077FF" />
            <stop offset="55%" stopColor="#0044BB" />
            <stop offset="100%" stopColor="#0A1D56" />
          </linearGradient>
          <linearGradient id="mv-center-top" x1="16" y1="10" x2="48" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00B4FF" />
            <stop offset="50%" stopColor="#0077FF" />
            <stop offset="100%" stopColor="#0044BB" />
          </linearGradient>
          <linearGradient id="mv-center-bot" x1="32" y1="28" x2="32" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0088FF" />
            <stop offset="100%" stopColor="#0A1D56" />
          </linearGradient>
        </defs>
        {/* Pilar esquerdo */}
        <path d="M8 10L19 10L19 46L8 37Z" fill="url(#mv-left)" />
        {/* Pilar direito */}
        <path d="M56 10L45 10L45 46L56 37Z" fill="url(#mv-right)" />
        {/* V superior em destaque azul elétrico */}
        <path d="M8 10L19 10L32 27L45 10L56 10L32 40Z" fill="url(#mv-center-top)" />
        {/* Chevron inferior central 3D */}
        <path d="M21 34L32 47L43 34L43 46L32 58L21 46Z" fill="url(#mv-center-bot)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`text-xl font-extrabold tracking-tight ${
            inverted ? "text-white" : "text-[#0A1D56]"
          }`}
        >
          MULTI<span className={inverted ? "text-[#38BDF8]" : "text-[#0052CC]"}>VUS</span>
        </span>
        {showSubtitle && (
          <span
            className={`text-[10px] font-semibold tracking-[0.22em] uppercase mt-0.5 ${
              inverted ? "text-blue-200/90" : "text-[#0A1D56]/75"
            }`}
          >
            INFORMÁTICA
          </span>
        )}
      </span>
    </span>
  )
}
