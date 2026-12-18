import { createIcon } from "../create-icon"

/** Fluxo */
export const WorkflowIcon = createIcon("WorkflowIcon", () => (
  <>
    <rect x="3.5" y="3.5" width="6" height="6" rx="1.5" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <rect x="3.5" y="3.5" width="6" height="6" rx="1.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <rect x="14.5" y="14.5" width="6" height="6" rx="1.5" stroke="none" style={{ fill: "var(--oi-tint, currentColor)", fillOpacity: "var(--oi-tint-opacity, 0.16)" }} />
    <rect x="14.5" y="14.5" width="6" height="6" rx="1.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
    <path d="M9.5 6.5H14a2.5 2.5 0 0 1 2.5 2.5v5.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--oi-line, currentColor)", strokeOpacity: "var(--oi-line-opacity, 1)" }} />
  </>
))

export default WorkflowIcon
