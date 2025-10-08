import Link from 'next/link'
import { motion } from 'framer-motion'
import MenuIcon from './icons/MenuIcon'
import { useAuth } from '../lib/useAuth'

export default function Navbar(){
  const { user, logout } = useAuth()

  return (
    <motion.header className="bg-white border-b" initial={{ y: -20, opacity: 0 }} animate={{ y:0, opacity:1 }}>
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-bold text-lg text-primary">
          <div className="w-10 h-10 rounded-base bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white">BL</div>
          BizLookup
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/pricing" className="hover:underline">Pricing</Link>
          <Link href="/search" className="hover:underline">Search</Link>
          <Link href="/contact" className="hover:underline">Contact</Link>
          {!user && <Link href="/login" className="px-3 py-1.5 rounded-base bg-primary text-white">Sign in</Link>}
          {user && (
            <div className="flex items-center gap-3">
              <Link href="/dashboard" className="text-sm">{user.name}</Link>
              <button onClick={logout} className="px-3 py-1 rounded-base border">Sign out</button>
            </div>
          )}
        </nav>

        <div className="md:hidden">
          <button aria-label="Open menu" className="p-2">
            <MenuIcon />
          </button>
        </div>
      </div>
    </motion.header>
  )
}
