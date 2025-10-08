import Head from 'next/head'
import { motion } from 'framer-motion'
import SearchBar from '../components/SearchBar'
import Button from '../components/Button'

const fadeUp = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }

export default function Home(){
  return (
    <>
      <Head>
        <title>BizLookup — Discover companies worldwide</title>
        <meta name="description" content="Search millions of corporate registries and official filings." />
      </Head>

      <motion.section className="py-12 bg-gradient-to-b from-white to-gray-50" initial="hidden" animate="show" exit="hidden">
        <motion.div className="max-w-5xl mx-auto text-center px-4" variants={fadeUp} transition={{duration:0.5}}>
          <h1 className="text-4xl font-bold">Find companies, filings and credentials — everywhere</h1>
          <p className="mt-3 text-gray-600">Search millions of corporate registries and official filings.</p>
          <div className="mt-6 max-w-xl mx-auto">
            <SearchBar />
          </div>
        </motion.div>
      </motion.section>

      <section className="py-12">
        <motion.div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 px-4" initial="hidden" whileInView="show" viewport={{once:true}}>
          {[{
            title: '40M+', sub: 'companies indexed', icon: (<svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="#E6F7F5"/><path d="M7 12h10" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round"/></svg>)
          },{
            title: '100+', sub: 'countries & registries', icon: (<svg width="48" height="48" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#F3E8FF"/><path d="M7 12h10" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round"/></svg>)
          },{
            title: 'Official', sub: 'sourced & verified', icon: (<svg width="48" height="48" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#FEF3C7"/><path d="M7 12h10" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round"/></svg>)
          }].map((c, i) => (
            <motion.div key={c.title} className="bg-white p-6 rounded shadow-sm flex gap-4 items-center" variants={fadeUp} transition={{delay: i*0.08}}>
              <div className="flex-shrink-0">{c.icon}</div>
              <div>
                <div className="text-3xl font-bold">{c.title}</div>
                <div className="text-sm text-gray-600">{c.sub}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-center">How it works</h2>
          <motion.div className="mt-6 grid md:grid-cols-3 gap-6" initial="hidden" whileInView="show" viewport={{once:true}}>
            {['Search','Inspect','Extract'].map((t,i)=> (
              <motion.div key={t} variants={fadeUp} transition={{delay:i*0.08}} className="bg-white p-6 rounded shadow-sm text-center">
                <div className="mx-auto w-16 h-16 flex items-center justify-center bg-primary/10 rounded-full font-bold text-primary">{i+1}</div>
                <h4 className="mt-3 font-semibold">{t}</h4>
                <p className="text-sm text-gray-600 mt-2">{['Find companies across registries with a unified search.','Browse filings, officers and related entities.','Purchase certified extracts or download reports.'][i]}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-semibold">Featured countries</h2>
          <motion.div className="mt-6 grid md:grid-cols-4 gap-4" initial="hidden" whileInView="show" viewport={{once:true}}>
            {['United States','Canada','Germany','France'].map((c,i)=> (
              <motion.div key={c} variants={fadeUp} transition={{delay:i*0.06}} className="bg-white p-4 rounded cursor-pointer hover:shadow-md flex items-center gap-3">
                <svg width="36" height="24" viewBox="0 0 36 24" className="flex-shrink-0"><rect width="36" height="24" rx="3" fill="#e6f7f5"/></svg>
                <div>
                  <div className="font-semibold">{c}</div>
                  <div className="text-sm text-gray-600">Registry coverage</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-center">Testimonials</h2>
          <motion.div className="mt-6 grid md:grid-cols-3 gap-4" initial="hidden" whileInView="show" viewport={{once:true}}>
            {[['Great data','Alice, Compliance Lead'],['Saved us time','Bob, Investigator'],['Reliable extracts','Carol, Legal']].map((t,i)=> (
              <motion.div key={t[0]} variants={fadeUp} transition={{delay:i*0.08}} className="bg-white p-6 rounded shadow-sm"> 
                <div className="text-xl font-semibold">“{t[0]}”</div>
                <div className="text-sm text-gray-600 mt-2">— {t[1]}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-12 text-center">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow-sm">
          <h3 className="text-xl font-semibold">Get started with a free plan</h3>
          <p className="mt-2 text-gray-600">Try search with limited credits.</p>
          <div className="mt-4 flex justify-center">
            <Button>Get started</Button>
          </div>
        </div>
      </section>
    </>
  )
}
