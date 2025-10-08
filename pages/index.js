import Hero from '../components/Hero'
import FeaturedCountry from '../components/FeaturedCountry'
import Testimonials from '../components/Testimonials'
import PricingTeaser from '../components/PricingTeaser'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import GlobeIcon from '../components/icons/GlobeIcon'
import DocumentIcon from '../components/icons/DocumentIcon'
import CheckIcon from '../components/icons/CheckIcon'
import SpeedIcon from '../components/icons/SpeedIcon'

function AnimatedCount({ target = 0, suffix = '', className = '' }){
  const [value, setValue] = useState(0)
  useEffect(()=>{
    let raf = null
    const duration = 900
    const start = performance.now()
    const end = Number(target) || 0
    const step = (now)=>{
      const t = Math.min(1, (now - start) / duration)
      const cur = Math.floor(t * end)
      setValue(cur)
      if(t < 1) raf = requestAnimationFrame(step)
      else setValue(end)
    }
    raf = requestAnimationFrame(step)
    return ()=> cancelAnimationFrame(raf)
  }, [target])

  return <div className={className}>{value}{suffix}</div>
}

export default function Home(){
  const featured = [
    { name: 'United Kingdom', count: '12M' },
    { name: 'United States', count: '9M' },
    { name: 'Germany', count: '5M' },
    { name: 'France', count: '4M' },
  ]

  return (
    <div>
      <Hero />
      <motion.section className="py-8" initial={{ opacity:0, y: 6 }} animate={{ opacity:1, y:0 }} transition={{ duration: .36 }}>
        <h3 className="text-xl font-semibold">Featured registries</h3>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
          {featured.map((c,i)=> <FeaturedCountry key={i} country={c} />)}
        </div>
      </motion.section>

      <motion.section className="py-8 grid gap-4" initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} transition={{ duration: .36, delay: .08 }}>
        <h3 className="text-xl font-semibold">How it works</h3>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div className="card p-6 card-hover flex items-start gap-4">
            <div className="w-12 h-12 rounded-base bg-primary/10 text-primary flex items-center justify-center"><span className="sr-only">Search</span><svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 21l-4.35-4.35" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="11" cy="11" r="6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
            <div>
              <h4 className="font-semibold">Search globally</h4>
              <p className="soft-muted text-sm mt-1">Find companies by name, registration number, or domain across registries.</p>
            </div>
          </motion.div>

          <motion.div className="card p-6 card-hover flex items-start gap-4">
            <div className="w-12 h-12 rounded-base bg-accent/10 text-accent flex items-center justify-center"><GlobeIcon /></div>
            <div>
              <h4 className="font-semibold">Verify source records</h4>
              <p className="soft-muted text-sm mt-1">Access registry-sourced filings, officers, and certified extracts for compliance.</p>
            </div>
          </motion.div>

          <motion.div className="card p-6 card-hover flex items-start gap-4">
            <div className="w-12 h-12 rounded-base bg-primary/10 text-primary flex items-center justify-center"><DocumentIcon /></div>
            <div>
              <h4 className="font-semibold">Download official extracts</h4>
              <p className="soft-muted text-sm mt-1">Purchase and download official, registry-certified documents instantly.</p>
            </div>
          </motion.div>
        </div>

        <div className="mt-8">
          <h3 className="text-xl font-semibold">Why choose us</h3>
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <motion.div className="card p-6 card-hover" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .05 }}>
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-full bg-primary/10 text-primary"><CheckIcon /></div>
                  <div>
                    <h4 className="font-semibold">Trusted sources</h4>
                    <p className="soft-muted text-sm mt-1">Direct registry data and audit trails for compliance teams.</p>
                    <ul className="text-sm mt-3 space-y-2">
                      <li className="flex items-start gap-2 text-sm soft-muted"><span className="mt-0.5"><CheckIcon /></span> Source-level provenance</li>
                      <li className="flex items-start gap-2 text-sm soft-muted"><span className="mt-0.5"><CheckIcon /></span> Time-stamped snapshots</li>
                    </ul>
                    <a href="/docs" className="text-sm text-primary mt-3 inline-block">Learn more →</a>
                  </div>
                </div>
              </motion.div>

              <motion.div className="card p-6 card-hover" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }}>
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-full bg-accent/10 text-accent"><SpeedIcon /></div>
                  <div>
                    <h4 className="font-semibold">Fast & scalable</h4>
                    <p className="soft-muted text-sm mt-1">Low-latency search and bulk exports for teams of any size.</p>
                    <ul className="text-sm mt-3 space-y-2">
                      <li className="flex items-start gap-2 text-sm soft-muted"><span className="mt-0.5"><CheckIcon /></span> API access</li>
                      <li className="flex items-start gap-2 text-sm soft-muted"><span className="mt-0.5"><CheckIcon /></span> Bulk download support</li>
                    </ul>
                    <a href="/api" className="text-sm text-primary mt-3 inline-block">Learn more →</a>
                  </div>
                </div>
              </motion.div>

              <motion.div className="card p-6 card-hover" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18 }}>
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-full bg-primary/10 text-primary"><DocumentIcon /></div>
                  <div>
                    <h4 className="font-semibold">Compliant documents</h4>
                    <p className="soft-muted text-sm mt-1">Certified extracts you can rely on for legal and KYC workflows.</p>
                    <ul className="text-sm mt-3 space-y-2">
                      <li className="flex items-start gap-2 text-sm soft-muted"><span className="mt-0.5"><CheckIcon /></span> Official registry extracts</li>
                      <li className="flex items-start gap-2 text-sm soft-muted"><span className="mt-0.5"><CheckIcon /></span> Secure delivery</li>
                    </ul>
                    <a href="/docs/extracts" className="text-sm text-primary mt-3 inline-block">Learn more →</a>
                  </div>
                </div>
              </motion.div>
            </div>

            <aside className="card p-6 bg-gradient-to-br from-primary/5 to-accent/5 flex flex-col justify-between w-full order-last lg:order-last lg:col-span-1">
              <div>
                <h4 className="w-full block font-semibold">Get started today</h4>
                <p className="soft-muted text-sm mt-1">Sign up and run your first global search in seconds.</p>
                <AnimatedCount className="mt-4 text-3xl font-bold" target={40} suffix="M+" />
                <div className="soft-muted text-sm">companies indexed • 100+ countries</div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div className="text-sm soft-muted">Used by</div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="px-3 py-1 bg-white rounded shadow-sm text-sm">Acme</div>
                    <div className="px-3 py-1 bg-white rounded shadow-sm text-sm">FinTrust</div>
                    <div className="px-3 py-1 bg-white rounded shadow-sm text-sm">GlobalLaw</div>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <a href="/pricing" className="w-full text-center inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-base btn-transition">Start free trial</a>
              </div>
            </aside>
          </div>
        </div>
      </motion.section>

      <Testimonials />

      <div className="mt-6">
        <PricingTeaser />
      </div>
    </div>
  )
}
