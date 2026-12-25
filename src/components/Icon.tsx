import type { ReactNode } from 'react'

const SHAPES = {
  address: <><path d="M12 21.5s7-6.6 7-12a7 7 0 0 0-14 0c0 5.4 7 12 7 12z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  phone: <path d="M6.5 3.5h3l1.5 4.5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4.5 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z" />,
  email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></>,
  camera: <><path d="M4 7h3.2l1.6-2.5h6.4L16.8 7H20a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 7z" /><circle cx="12" cy="12.8" r="3.7" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></>,
  facebook: <><circle cx="12" cy="12" r="11" fill="currentColor" stroke="none" /><path d="M13.3 23v-8.5h2.9l.5-3.3h-3.4V9.1c0-1 .5-1.8 1.9-1.8h1.6V4.5s-1.4-.2-2.7-.2c-2.7 0-4.3 1.6-4.3 4.5v2.4H6.9v3.3h2.9V23z" fill="#fff" stroke="none" /></>,
} satisfies Record<string, ReactNode>

export function Icon({ name }: { name: keyof typeof SHAPES }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {SHAPES[name]}
    </svg>
  )
}
