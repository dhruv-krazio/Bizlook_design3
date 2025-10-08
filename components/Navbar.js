import Link from 'next/link'
import { useRouter } from 'next/router'
import design from '../config/designConfig'

export default function Navbar(){
  const router = useRouter()
  const items = [
    { href: '/', label: 'Home' },
    { href: '/search', label: 'Search' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/dashboard', label: 'Dashboard' }
  ]

  return (
    <nav className="bg-white border-b">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-bold text-lg" style={{color: design.colors.primary}}>BizLookup</Link>
            <div className="hidden md:flex items-center space-x-2">
              {items.map(i=> (
                <Link key={i.href} href={i.href} className={`px-3 py-2 rounded-md ${router.pathname === i.href ? 'bg-primary text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
                  {i.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm px-3 py-2">Sign in</Link>
            <Link href="/register" className="bg-primary text-white px-3 py-2 rounded-md">Get started</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
