import Head from 'next/head'
import PricingCard from '../components/PricingCard'
import { useRouter } from 'next/router'

export default function Pricing(){
  const plans = [
    { title: 'Starter', price: '$0/mo', features: ['Basic search', 'Email support'] },
    { title: 'Pro', price: '$49/mo', features: ['Advanced filters', 'CSV export'], highlight: true },
    { title: 'Enterprise', price: 'Contact', features: ['SLA', 'Dedicated support'] }
  ]

  const router = useRouter()
  return (
    <>
      <Head>
        <title>Pricing — BizLookup</title>
      </Head>
      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-4">
        {plans.map(p => (
          <div key={p.title} onClick={()=>router.push('/checkout')}>
            <PricingCard {...p} />
          </div>
        ))}
      </div>
    </>
  )
}
