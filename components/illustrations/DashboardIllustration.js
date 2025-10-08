export default function DashboardIllustration({className=''}){
  return (
    <svg className={className} viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dashboard illustration">
      <defs>
        <linearGradient id="d1" x1="0" x2="1"><stop offset="0%" stopColor="#F0FDF4"/><stop offset="100%" stopColor="#F8FAFC"/></linearGradient>
      </defs>
      <rect rx="12" width="600" height="200" fill="url(#d1)" />
      <g transform="translate(28,24)">
        <rect width="140" height="120" rx="8" fill="#fff" stroke="#E6E6F0" />
        <rect x="168" y="12" width="360" height="80" rx="8" fill="#fff" stroke="#E6E6F0" />
      </g>
    </svg>
  )
}
