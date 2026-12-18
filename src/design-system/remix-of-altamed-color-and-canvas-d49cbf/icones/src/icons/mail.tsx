import { createIcon } from "../create-icon"

/** E-mail */
export const MailIcon = createIcon("MailIcon", () => (
  <>
    <rect x="3" y="5.5" width="18" height="13" rx="3" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <rect x="3" y="5.5" width="18" height="13" rx="3" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M3.8 7.7l8.2 6 8.2-6" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
  </>
))

export default MailIcon
