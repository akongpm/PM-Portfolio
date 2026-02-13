import type { ReactNode } from "react";

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const icons: Record<string, ReactNode> = {
  react: (
    <svg {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9" ry="3.4" />
      <ellipse cx="12" cy="12" rx="9" ry="3.4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.4" transform="rotate(120 12 12)" />
    </svg>
  ),
  typescript: (
    <svg {...base} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 9h8" />
      <path d="M12 9v8" />
      <path d="M8 15h4" />
    </svg>
  ),
  figma: (
    <svg {...base} aria-hidden="true">
      <circle cx="9" cy="6.5" r="3" />
      <circle cx="15" cy="6.5" r="3" />
      <circle cx="9" cy="12" r="3" />
      <circle cx="9" cy="17.5" r="3" />
      <circle cx="15" cy="12" r="3" />
    </svg>
  ),
  node: (
    <svg {...base} aria-hidden="true">
      <path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" />
      <path d="M9 10h6v4H9z" />
    </svg>
  ),
  api: (
    <svg {...base} aria-hidden="true">
      <path d="M8 8l-4 4 4 4" />
      <path d="M16 8l4 4-4 4" />
      <path d="M12 6l-2 12" />
    </svg>
  ),
  postman: (
    <svg {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M9 14l6-4" />
      <circle cx="9" cy="14" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  ),
  sql: (
    <svg {...base} aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
      <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </svg>
  ),
  postgres: (
    <svg {...base} aria-hidden="true">
      <path d="M7 7c0-2.2 2.2-4 5-4s5 1.8 5 4-2.2 4-5 4-5-1.8-5-4z" />
      <path d="M8 11v6c0 2 2 4 4 4s4-2 4-4v-6" />
    </svg>
  ),
  bigquery: (
    <svg {...base} aria-hidden="true">
      <circle cx="10" cy="10" r="5" />
      <path d="M14 14l6 6" />
      <path d="M10 7v6" />
    </svg>
  ),
  jira: (
    <svg {...base} aria-hidden="true">
      <path d="M7 7h6v6H7z" />
      <path d="M13 13h4v4h-4z" />
    </svg>
  ),
  confluence: (
    <svg {...base} aria-hidden="true">
      <path d="M7 7c2 2 4 3 7 3" />
      <path d="M17 17c-2-2-4-3-7-3" />
      <path d="M7 17c2-2 4-3 7-3" />
      <path d="M17 7c-2 2-4 3-7 3" />
    </svg>
  ),
  miro: (
    <svg {...base} aria-hidden="true">
      <path d="M6 18V6l4 12V6l4 12V6" />
    </svg>
  ),
  looker: (
    <svg {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  ),
};
