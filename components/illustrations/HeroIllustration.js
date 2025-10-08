export default function HeroIllustration({className=''}){
  return (
    <svg className={className} viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Search illustration">
      <defs>
        <linearGradient id="a" x1="0" x2="1">
          <stop offset="0%" stopColor="#D1FAE5" />
          <stop offset="100%" stopColor="#EDE9FE" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="800" height="520" rx="20" fill="url(#a)"/>
      <g transform="translate(60,60)">
        <rect x="0" y="0" width="420" height="320" rx="16" fill="#fff" opacity="0.9" />
        <g transform="translate(24,24)">
          <rect x="0" y="0" width="220" height="18" rx="6" fill="#EEF2FF" />
          <rect x="0" y="34" width="300" height="18" rx="6" fill="#F0FDF4" />
          <rect x="0" y="68" width="180" height="18" rx="6" fill="#FEF3C7" />
        </g>
      </g>
      <g transform="translate(360,120)">
        <circle cx="140" cy="80" r="72" fill="#fff" opacity="0.95" />
        <path d="M60 160c30-40 100-40 140 0" stroke="#C7B8FF" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  )
}
