import { createIcon } from "../create-icon"

/** Histórico */
export const HistoryIcon = createIcon("HistoryIcon", () => (
  <>
    <circle cx="12" cy="12" r="6.5" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M3.5 4v4.5H8" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M12 7.8V12l3 2" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
  </>
))

export default HistoryIcon
