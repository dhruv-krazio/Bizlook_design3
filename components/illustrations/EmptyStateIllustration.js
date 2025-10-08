export default function EmptyStateIllustration({className=''}){
  return (
    <svg className={className} viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Empty state illustration">
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#FFF7ED" />
        </linearGradient>
      </defs>
      <rect rx="12" width="420" height="220" fill="url(#g1)" />
      <g transform="translate(36,24)">
        <rect width="120" height="80" rx="8" fill="#fff" stroke="#E6E6F0" />
        <rect x="140" y="12" width="220" height="56" rx="8" fill="#fff" stroke="#E6E6F0" />
        <circle cx="60" cy="140" r="18" fill="#fff" stroke="#E6E6F0" />
      </g>
    </svg>
  )
}
