import { createIcon } from "../create-icon"

/** Enviar */
export const SendIcon = createIcon("SendIcon", () => (
  <>
    <path d="M21 3.5L3 10.5l7 3 3 7z" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <path d="M21 3.5L3 10.5l7 3 3 7z" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M10 13.5L21 3.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
  </>
))

export default SendIcon
