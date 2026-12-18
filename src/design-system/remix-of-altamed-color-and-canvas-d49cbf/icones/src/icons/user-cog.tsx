import { createIcon } from "../create-icon"

/** Usuários */
export const UserCogIcon = createIcon("UserCogIcon", () => (
  <>
    <circle cx="10" cy="8" r="3.5" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <circle cx="10" cy="8" r="3.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M3.5 20.5v-.8a5.5 5.5 0 0 1 5.5-5.5h2" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <circle cx="17.5" cy="17" r="3" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <circle cx="17.5" cy="17" r="3" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <circle cx="17.5" cy="17" r="0.9" stroke="none" style={{ fill: "var(--oi-line, currentColor)", fillOpacity: "var(--oi-line-opacity, 1)" }} />
  </>
))

export default UserCogIcon
