export default function ContactIllustration({className=''}){
  return (
    <svg className={className} viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Contact illustration">
      <defs>
        <linearGradient id="c1" x1="0" x2="1"><stop offset="0%" stopColor="#ECFEFF"/><stop offset="100%" stopColor="#F3E8FF"/></linearGradient>
      </defs>
      <rect rx="16" width="560" height="320" fill="url(#c1)" />
      <g transform="translate(36,36)">
        <rect width="220" height="44" rx="8" fill="#fff" stroke="#E6E6F0" />
        <rect y="64" width="480" height="140" rx="12" fill="#fff" stroke="#E6E6F0" />
      </g>
    </svg>
  )
}
