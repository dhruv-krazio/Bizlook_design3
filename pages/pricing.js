import { motion } from 'framer-motion'
import { useRouter } from 'next/router'
import PricingIllustration from '../components/illustrations/PricingIllustration'

export default function Pricing(){
  const router = useRouter()
  const plans = [
    { id: 'free', name: 'Free', price: '$0', features: ['Search', 'Limited results'] },
    { id: 'standard', name: 'Standard', price: '$49/mo', features: ['API access', 'Bulk downloads'] },
    { id: 'pro', name: 'Pro', price: '$199/mo', features: ['Priority support', 'Advanced filters'] },
  ]

  function goToCheckout(plan){
    router.push({ pathname: '/checkout', query: { plan: plan.id } })
  }

  return (
    <div>
      <header className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Pricing</h1>
          <p className="soft-muted">Flexible plans for individuals and teams.</p>
        </div>
        <div className="w-full md:w-72">
          <PricingIllustration className="w-full h-auto" />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map(p=> (
          <motion.div key={p.id} className="card p-6 card-hover">
            <h3 className="font-semibold text-xl">{p.name}</h3>
            <div className="text-3xl font-bold mt-4">{p.price}</div>
            <ul className="mt-4 space-y-2 text-sm soft-muted">
              {p.features.map((f,i)=> <li key={i}>• {f}</li>)}
            </ul>
            <div className="mt-6">
              <button onClick={()=>goToCheckout(p)} className="px-4 py-2 bg-primary text-white rounded-base btn-transition">Get started</button>
            </div>
          </motion.div>
        ))}
      </div>

      <section className="mt-8">
        <h3 className="font-semibold">FAQ</h3>
        <div className="mt-2 text-sm soft-muted">Common questions about pricing and billing.</div>
      </section>
    </div>
  )
}
