import type { ReactNode } from 'react'

const icons = {
  cloud: <path d="M6.4 18a4.4 4.4 0 1 1 .7-8.74A5.6 5.6 0 0 1 18 10.6a3.7 3.7 0 0 1-.5 7.4H6.4Z" />,
  network: <><rect x="9" y="3" width="6" height="5" rx="1" /><rect x="2" y="16" width="6" height="5" rx="1" /><rect x="16" y="16" width="6" height="5" rx="1" /><path d="M12 8v4m-7 4v-4h14v4" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></>,
  shield: <><path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z" /><path d="m9 12 2 2 4-4" /></>,
  deploy: <><path d="M12 3v12m-4-8 4-4 4 4M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" /></>,
  box: <path d="m12 2.5 9 5.3v8.4l-9 5.3-9-5.3V7.8l9-5.3Zm0 10.6 9-5.3m-9 5.3L3 7.8m9 5.3v8.4" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  external: <path d="M6 18 18 6M7 6h11v11" />,
  play: <path d="M7 4.5v15l12-7.5L7 4.5Z" />,
  book: <><path d="M12 5.7C9 3.9 6 3.9 3 5.5v14c3-1.6 6-1.6 9 .2 3-1.8 6-1.8 9-.2v-14c-3-1.6-6-1.6-9 .2Zm0 0v14" /></>,
  pulse: <path d="M2 12h5l2-6 4 12 2-6h7" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" /></>,
  map: <><path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16" /></>,
  check: <path d="m4 12 5 5L20 6" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof icons

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  )
}
