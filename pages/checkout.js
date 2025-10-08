import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

export default function Checkout(){
  const router = useRouter()
  const { plan } = router.query
  const [status, setStatus] = useState(null)

  const priceMap = { free: 0, standard: 49, pro: 199 }

  async function confirm(){
    const res = await fetch('/api/checkout', { method: 'POST', headers: { 'content-type':'application/json' }, body: JSON.stringify({ item: plan || 'standard' }) })
    const data = await res.json()
    if(data?.success){
      setStatus({ ok: true, orderId: data.orderId })
      try{
        const raw = localStorage.getItem('demo_orders')
        const arr = raw ? JSON.parse(raw) : []
        arr.unshift({ orderId: data.orderId, item: plan || 'standard', status: 'Completed' })
        localStorage.setItem('demo_orders', JSON.stringify(arr))
      }catch(e){}
    }else{
      setStatus({ ok: false })
    }
  }

  useEffect(()=>{
    // quick redirect if no plan
    if(!plan) return
  },[plan])

  if(status && status.ok) return (
    <div className="max-w-3xl mx-auto text-center card p-6">
      <h2 className="text-xl font-semibold">Payment successful</h2>
      <p className="soft-muted mt-2">Order ID: {status.orderId}</p>
      <div className="mt-4">
        <button onClick={()=>router.push('/dashboard')} className="px-4 py-2 bg-primary text-white rounded-base">Go to dashboard</button>
      </div>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 card p-4">
          <h4 className="font-semibold">Billing info</h4>
          <div className="mt-2 text-sm soft-muted">Form fields (mock)</div>
        </div>
        <aside className="card p-4">
          <h4 className="font-semibold">Order summary</h4>
          <div className="mt-2">Plan: {plan || 'standard'}</div>
          <div className="mt-2">Price: ${priceMap[plan] ?? priceMap['standard']}</div>
          <div className="mt-4">
            <button onClick={confirm} className="px-4 py-2 bg-primary text-white rounded-base">Confirm & pay</button>
          </div>
        </aside>
      </div>
    </div>
  )
}
