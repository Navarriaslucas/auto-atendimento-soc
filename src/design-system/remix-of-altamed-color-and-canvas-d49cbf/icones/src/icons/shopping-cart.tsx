import { createIcon } from "../create-icon"

/** Compras */
export const ShoppingCartIcon = createIcon("ShoppingCartIcon", () => (
  <>
    <path d="M6.2 8H20l-1.5 6.6a1.8 1.8 0 0 1-1.8 1.4H9.5a1.8 1.8 0 0 1-1.8-1.4z" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <path d="M3 4h2.4l2.3 10.2a1.8 1.8 0 0 0 1.8 1.4h7.2a1.8 1.8 0 0 0 1.8-1.4L20 8H6.2" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <circle cx="9.5" cy="19.5" r="1.3" stroke="none" style={{ fill: "var(--oi-line, currentColor)", fillOpacity: "var(--oi-line-opacity, 1)" }} />
    <circle cx="17" cy="19.5" r="1.3" stroke="none" style={{ fill: "var(--oi-line, currentColor)", fillOpacity: "var(--oi-line-opacity, 1)" }} />
  </>
))

export default ShoppingCartIcon
