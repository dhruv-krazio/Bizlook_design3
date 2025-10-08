import { useEffect, useState } from 'react'
import { useAuth } from '../lib/useAuth'
import DashboardIllustration from '../components/illustrations/DashboardIllustration'

export default function Dashboard(){
  const { user } = useAuth()
  const [orders, setOrders] = useState([])

  useEffect(()=>{
    try{
      const raw = localStorage.getItem('demo_orders')
      if(raw) setOrders(JSON.parse(raw))
    }catch(e){}
  },[])

  return (
    <div>
      <div className="flex items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold">Your dashboard</h1>
          <div className="soft-muted">Welcome back, {user?.name || 'Guest'}</div>
        </div>
        <div className="w-64 hidden md:block">
          <DashboardIllustration className="w-full h-auto" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="md:col-span-1 card p-4">
          <h4 className="font-semibold">Account</h4>
          <div className="mt-3">
            <div className="font-semibold">{user?.name || 'Guest'}</div>
            <div className="text-sm soft-muted">{user?.email || 'Not signed in'}</div>
          </div>
        </aside>

        <main className="md:col-span-3">
          <div className="card p-4">
            <h3 className="font-semibold">Recent orders</h3>
            <div className="mt-3">
              {orders.length === 0 && <div className="soft-muted">No recent orders</div>}
              <ul className="space-y-2 mt-3">
                {orders.map((o,i)=> (
                  <li key={i} className="p-3 border rounded-base flex items-center justify-between card-hover">
                    <div>
                      <div className="font-semibold">{o.item}</div>
                      <div className="text-sm soft-muted">Order: {o.orderId}</div>
                    </div>
                    <div className="text-sm">{o.status}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
