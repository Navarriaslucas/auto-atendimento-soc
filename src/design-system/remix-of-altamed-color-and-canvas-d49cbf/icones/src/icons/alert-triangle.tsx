import { createIcon } from "../create-icon"

/** Alerta */
export const AlertTriangleIcon = createIcon("AlertTriangleIcon", () => (
  <>
    <path d="M12 4.2a1.4 1.4 0 0 1 1.2.7l7.6 13.2a1.4 1.4 0 0 1-1.2 2.1H4.4a1.4 1.4 0 0 1-1.2-2.1l7.6-13.2A1.4 1.4 0 0 1 12 4.2z" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <path d="M12 4.2a1.4 1.4 0 0 1 1.2.7l7.6 13.2a1.4 1.4 0 0 1-1.2 2.1H4.4a1.4 1.4 0 0 1-1.2-2.1l7.6-13.2A1.4 1.4 0 0 1 12 4.2z" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M12 9.5v4.2" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <circle cx="12" cy="17" r="1" stroke="none" style={{ fill: "var(--oi-line, currentColor)", fillOpacity: "var(--oi-line-opacity, 1)" }} />
  </>
))

export default AlertTriangleIcon
