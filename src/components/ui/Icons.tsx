type P = { className?: string }
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, 'aria-hidden': true as const }

export const ArrowRight = ({ className = 'btn__arrow' }: P) => (
  <svg viewBox="0 0 18 10" className={className} {...base}>
    <path d="M0 5h17M12.5 0.8 17 5l-4.5 4.2" />
  </svg>
)
export const ArrowLeft = ({ className = 'btn__arrow' }: P) => (
  <svg viewBox="0 0 18 10" className={className} {...base}>
    <path d="M18 5H1M5.5 0.8 1 5l4.5 4.2" />
  </svg>
)
export const CloseIcon = ({ className }: P) => (
  <svg viewBox="0 0 20 20" width="20" height="20" className={className} {...base}>
    <path d="M3 3l14 14M17 3 3 17" />
  </svg>
)
export const InfoIcon = ({ className = 'notice__icon' }: P) => (
  <svg viewBox="0 0 20 20" className={className} {...base}>
    <circle cx="10" cy="10" r="8.5" />
    <path d="M10 9v5M10 6.2v.1" strokeLinecap="round" />
  </svg>
)
export const AlertIcon = ({ className = 'notice__icon' }: P) => (
  <svg viewBox="0 0 20 20" className={className} {...base}>
    <path d="M10 2.5 18 17H2z" strokeLinejoin="round" />
    <path d="M10 8v4M10 14.4v.1" strokeLinecap="round" />
  </svg>
)
export const CheckIcon = ({ className = 'notice__icon' }: P) => (
  <svg viewBox="0 0 20 20" className={className} {...base}>
    <circle cx="10" cy="10" r="8.5" />
    <path d="m6.5 10.2 2.4 2.4 4.6-5" />
  </svg>
)
export const RotateIcon = ({ className }: P) => (
  <svg viewBox="0 0 20 20" width="18" height="18" className={className} {...base}>
    <path d="M16.5 10a6.5 6.5 0 1 1-2-4.7M16.5 3v3.5H13" />
  </svg>
)
