import { createIcon } from "../create-icon"

/** Tarefas */
export const CheckSquareIcon = createIcon("CheckSquareIcon", () => (
  <>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M8 12.3l2.9 2.9 5.4-5.7" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
  </>
))

export default CheckSquareIcon
