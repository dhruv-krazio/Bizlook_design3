import { motion } from 'framer-motion'
import HeroIllustration from './illustrations/HeroIllustration'

export default function Hero(){
  return (
    <section className="bg-gradient-to-r from-white to-white/80 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ x: -30, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.5 }}>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">Search global company registries in seconds</h1>
          <p className="mt-4 text-gray-600">Find verified company data across multiple countries. Fast, reliable, and auditable.</p>

          <div className="mt-6">
            <div className="flex gap-2 max-w-xl">
              <input className="flex-1 border rounded-base px-4 py-3" placeholder="Search company name, registration number or domain" />
              <button className="px-5 py-3 bg-primary text-white rounded-base">Search</button>
            </div>
            <p className="text-sm soft-muted mt-2">Try: "Acme Ltd", "12345678", "acme.com"</p>
          </div>
        </motion.div>

        <motion.div className="relative" initial={{ x: 30, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.5 }}>
          <div className="w-full h-64 rounded-base flex items-center justify-center">
            <HeroIllustration className="w-full h-full" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
