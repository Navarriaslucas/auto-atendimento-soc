import { createIcon } from "../create-icon"

/** Conquistas */
export const AwardIcon = createIcon("AwardIcon", () => (
  <>
    <circle cx="12" cy="9" r="5.5" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <circle cx="12" cy="9" r="5.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M8.8 13.8L7.2 21 12 18.7l4.8 2.3-1.6-7.2" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
  </>
))

export default AwardIcon
