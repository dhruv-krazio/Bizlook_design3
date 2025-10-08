export default function PricingIllustration({className=''}){
  return (
    <svg className={className} viewBox="0 0 600 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pricing illustration">
      <defs>
        <linearGradient id="p1" x1="0" x2="1"><stop offset="0%" stopColor="#EFF6FF"/><stop offset="100%" stopColor="#FEE2E2"/></linearGradient>
      </defs>
      <rect rx="20" width="600" height="360" fill="url(#p1)" />
      <g transform="translate(48,48)">
        <rect x="0" y="0" width="160" height="220" rx="12" fill="#fff" stroke="#E6E6F0" />
        <rect x="200" y="0" width="160" height="260" rx="12" fill="#fff" stroke="#E6E6F0" />
        <rect x="400" y="0" width="160" height="180" rx="12" fill="#fff" stroke="#E6E6F0" />
      </g>
    </svg>
  )
}
