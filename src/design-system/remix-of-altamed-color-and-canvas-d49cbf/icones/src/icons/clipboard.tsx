import { createIcon } from "../create-icon"

/** Listas */
export const ClipboardIcon = createIcon("ClipboardIcon", () => (
  <>
    <rect x="5" y="4.5" width="14" height="16" rx="2.5" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <rect x="5" y="4.5" width="14" height="16" rx="2.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <rect x="9" y="3" width="6" height="3.5" rx="1.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M8.5 11h7" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M8.5 14.5h7" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M8.5 18h4" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
  </>
))

export default ClipboardIcon
