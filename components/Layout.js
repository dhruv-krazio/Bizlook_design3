import Navbar from './Navbar'
import Footer from './Footer'
import { motion } from 'framer-motion'

export default function Layout({ children}){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <motion.main className="flex-1" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.38 }}>
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
      </motion.main>
      <Footer />
    </div>
  )
}
