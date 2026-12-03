import type { ReactNode } from 'react'

type IconName =
  | 'menu'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'search'
  | 'heart'
  | 'bag'
  | 'user'
  | 'image'
  | 'arrow-right'
  | 'grid'
  | 'list'
  | 'filter'
  | 'sort'
  | 'expand'
  | 'share'
  | 'truck'
  | 'return'
  | 'plus'
  | 'minus'
  | 'x'
  | 'instagram'
  | 'facebook'
  | 'pinterest'
  | 'youtube'
  | 'phone'
  | 'lock'
  | 'clipboard'
  | 'logout'
  | 'check'
  | 'whatsapp'
  | 'map-pin'
  | 'download'
  | 'star'
  | 'camera'

type IconProps = {
  name: IconName
  size?: number
  className?: string
  filled?: boolean
}

const paths: Record<IconName, ReactNode> = {
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  'chevron-down': <path d="m7 9 5 5 5-5" />,
  'chevron-left': <path d="m15 18-6-6 6-6" />,
  'chevron-right': <path d="m9 18 6-6-6-6" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
  bag: <><path d="M6 8h12l1 13H5L6 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
  user: <><circle cx="12" cy="7" r="4" /><path d="M4.5 21a7.5 7.5 0 0 1 15 0" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="9" r="1.5" /><path d="m21 15-5-5L5 20" /></>,
  'arrow-right': <><path d="M4 12h16" /><path d="m15 7 5 5-5 5" /></>,
  grid: <><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><rect x="14" y="14" width="6" height="6" /></>,
  list: <><path d="M9 6h11M9 12h11M9 18h11" /><path d="M4 6h.01M4 12h.01M4 18h.01" /></>,
  filter: <path d="M4 5h16l-6 7v6l-4 2v-8L4 5Z" />,
  sort: <><path d="M4 7h16M7 12h10M10 17h4" /></>,
  expand: <><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" /><path d="m4 9 6-6M20 9l-6-6M4 15l6 6M20 15l-6 6" /></>,
  share: <><circle cx="18" cy="5" r="2" /><circle cx="6" cy="12" r="2" /><circle cx="18" cy="19" r="2" /><path d="m8 11 8-5M8 13l8 5" /></>,
  truck: <><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>,
  return: <><path d="M9 7H5v-4" /><path d="M5 7a8 8 0 1 1-1 8" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  x: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  facebook: <path d="M14 21v-8h3l1-4h-4V7.5c0-1.2.5-2 2.2-2H18V2.2A20 20 0 0 0 15.4 2C11.8 2 10 4.2 10 7.2V9H7v4h3v8" />,
  pinterest: <><circle cx="12" cy="12" r="9" /><path d="M9.5 19c.8-2.2 1.4-4.2 1.8-6.4-.7-1.3-.2-3.6 1.2-3.6 1 0 1.4.8 1.4 1.7 0 1-.7 2.5-1.1 3.9-.3 1.2.6 2.1 1.8 2.1 2.1 0 3.5-2.7 3.5-5.8 0-2.4-2-4.8-5.5-4.8-3.9 0-6.2 2.8-6.2 5.8 0 1.1.3 2.3 1.2 2.9" /></>,
  youtube: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3Z" /></>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92Z" />,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  clipboard: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V2h6v2M9 9h6M9 13h6M9 17h4" /></>,
  logout: <><path d="M10 5H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4" /><path d="M14 8l4 4-4 4M18 12H9" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  whatsapp: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3.5 20l1.2-4.1A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="M8.2 7.8c.3-.3.7-.2.9.2l1 2c.1.3.1.6-.1.8l-.7.7c.7 1.5 1.8 2.6 3.3 3.3l.7-.7c.2-.2.6-.3.8-.1l2 1c.4.2.5.6.2.9-.6.8-1.5 1.2-2.5 1.1-4.2-.5-7.5-3.8-8-8-.1-1 .4-1.9 1.1-2.5Z" /></>,
  'map-pin': <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 20h14" /></>,
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
  camera: <><path d="M14.5 4 16 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-3h5Z" /><circle cx="12" cy="13" r="4" /></>,
}

export function Icon({ name, size = 20, className, filled = false }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      {paths[name]}
    </svg>
  )
}
