import type { ReactNode, SVGProps } from 'react'

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  size?: number
}

function make(paths: ReactNode, fill = false) {
  return function Icon({ size = 22, ...rest }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        {...rest}
      >
        {paths}
      </svg>
    )
  }
}

export const WavesIcon = make(
  <>
    <path d="M2 12c3-3 5-3 8 0s5 3 8 0 3-1 4 0" />
    <path d="M2 17c3-3 5-3 8 0s5 3 8 0 3-1 4 0" />
    <path d="M2 7c3-3 5-3 8 0s5 3 8 0 3-1 4 0" />
  </>,
)

export const BoardIcon = make(
  <>
    <path d="M12 2c4 4 5 10 4 15-1 3-2 5-4 5s-3-2-4-5c-1-5 0-11 4-15z" />
    <path d="M12 6v12" />
  </>,
)

export const TrophyIcon = make(
  <>
    <path d="M8 21h8" />
    <path d="M12 17v4" />
    <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
    <path d="M17 5h3a3 3 0 0 1-3 4" />
    <path d="M7 5H4a3 3 0 0 0 3 4" />
  </>,
)

export const UserIcon = make(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
  </>,
)

export const BackIcon = make(<path d="M15 5l-7 7 7 7" />)
export const ChevronDownIcon = make(<path d="M6 9l6 6 6-6" />)
export const ChevronRightIcon = make(<path d="M9 5l7 7-7 7" />)
export const PlusIcon = make(<path d="M12 5v14M5 12h14" />)
export const CheckIcon = make(<path d="M5 12l5 5 9-10" strokeWidth={3.5} />)
export const FlameIcon = make(
  <path d="M12 3c2 3 5 5 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-8z" />,
)
export const SnowIcon = make(
  <>
    <path d="M12 2v20M4 7l16 10M20 7L4 17" />
    <path d="M9 4l3 2 3-2M9 20l3-2 3 2" />
  </>,
)
export const StarIcon = make(
  <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z" />,
)
export const StarFilledIcon = make(
  <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z" />,
  true,
)
export const ArrowIcon = make(<path d="M5 12h14M13 6l6 6-6 6" />)
export const DownloadIcon = make(
  <>
    <path d="M12 3v12" />
    <path d="M7 11l5 5 5-5" />
    <path d="M5 21h14" />
  </>,
)
export const ShareIcon = make(
  <>
    <path d="M12 15V3" />
    <path d="M8 7l4-4 4 4" />
    <path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" />
  </>,
)
export const WifiOffIcon = make(
  <>
    <path d="M2 2l20 20" />
    <path d="M8.5 16.5a5 5 0 0 1 7 0" />
    <path d="M2 8.8a15 15 0 0 1 4.2-2.6M10 5.1A15 15 0 0 1 22 8.8" />
    <path d="M12 20h.01" />
  </>,
)
export const CompassIcon = make(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M15.5 8.5l-2 5-5 2 2-5z" />
  </>,
)
export const CloseIcon = make(<path d="M6 6l12 12M18 6L6 18" />)
export const SearchIcon = make(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </>,
)
export const PinIcon = make(
  <>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </>,
)
export const CrosshairIcon = make(
  <>
    <circle cx="12" cy="12" r="7" />
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
  </>,
)
