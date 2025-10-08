import Link from 'next/link'
import { motion } from 'framer-motion'
import BriefcaseIcon from './icons/BriefcaseIcon'

export default function PricingTeaser(){
  return (
    <section className="py-8">
      <motion.div initial={{ scale:0.98, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration: 0.36 }} className="card p-6 flex flex-col md:flex-row items-center justify-between">
        <div>
          <h4 className="text-lg font-semibold">Plans for every team</h4>
          <p className="soft-muted mt-1">Pay as you go or subscribe for bulk access and API integration.</p>
        </div>
        <div className="mt-4 md:mt-0">
          <Link href="/pricing" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-base"><BriefcaseIcon /> View pricing</Link>
        </div>
      </motion.div>
    </section>
  )
}
