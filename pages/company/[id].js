import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

export default function CompanyDetail(){
  const router = useRouter()
  const { id } = router.query
  const [company, setCompany] = useState(null)

  useEffect(()=>{
    if(!id) return
    fetch(`/api/company/${id}`).then(r=>r.json()).then(setCompany)
  },[id])

  if(!company) return <div className="soft-muted">Loading company…</div>

  return (
    <div>
      <nav className="text-sm soft-muted mb-4">Home / Search / <span className="text-gray-700">{company.name}</span></nav>

      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{company.name}</h1>
          <div className="text-sm soft-muted">{company.country} • Reg: {company.reg}</div>
        </div>
        <div>
          <div className={`px-3 py-1 rounded-base ${company.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>{company.status || 'Active'}</div>
        </div>
      </header>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="md:col-span-2">
          <div className="card p-4">
            <h3 className="font-semibold">Summary</h3>
            <div className="mt-2 text-sm soft-muted">
              <div>Incorporation: {company.date}</div>
              <div>Address: {company.address}</div>
            </div>
          </div>

          <div className="mt-4">
            <div className="card p-4">
              <h4 className="font-semibold">Overview</h4>
              <p className="mt-2 soft-muted text-sm">Placeholder overview content about the company, business activities, and filings.</p>
            </div>

            <div className="mt-4 card p-4">
              <h4 className="font-semibold">Officers & Directors</h4>
              <ul className="mt-2">
                {company.officers?.map((o,i)=> <li key={i} className="text-sm soft-muted">{o.name} — {o.role}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <aside>
          <div className="card p-4">
            <h4 className="font-semibold">Download official extract</h4>
            <div className="mt-3 text-sm soft-muted">Certified document from registry</div>
            <div className="mt-4 flex items-center gap-2">
              <div className="text-2xl font-bold">$14</div>
              <button onClick={()=>router.push('/checkout')} className="px-3 py-2 bg-primary text-white rounded-base">Buy now</button>
            </div>
          </div>

          <div className="mt-4 card p-4 text-sm soft-muted">Source: Public registry • Legal: Use data subject to registry terms.</div>
        </aside>
      </div>
    </div>
  )
}
