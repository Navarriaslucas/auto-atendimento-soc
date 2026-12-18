import { createIcon } from "../create-icon"

/** Financeiro */
export const WalletIcon = createIcon("WalletIcon", () => (
  <>
    <rect x="3" y="6.5" width="18" height="13.5" rx="3" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <rect x="3" y="6.5" width="18" height="13.5" rx="3" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M5.5 6.5L15 3.7a1.5 1.5 0 0 1 2 1.4v1.4" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M21 11.3h-4.2a2.2 2.2 0 0 0 0 4.4H21" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <circle cx="16.8" cy="13.5" r="1" stroke="none" style={{ fill: "var(--oi-line, currentColor)", fillOpacity: "var(--oi-line-opacity, 1)" }} />
  </>
))

export default WalletIcon
