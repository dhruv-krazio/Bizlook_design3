import CompanyCard from '../components/CompanyCard'
import EmptyStateIllustration from '../components/illustrations/EmptyStateIllustration'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Search(){
  const [q,setQ] = useState('')
  const [results,setResults] = useState([])
  const [loading,setLoading] = useState(false)

  useEffect(()=>{
    const controller = new AbortController()
    if(q.length === 0) return setResults([])
    setLoading(true)
    fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal })
      .then(r=>r.json()).then(data=> setResults(data.results || []))
      .catch(()=>{})
      .finally(()=> setLoading(false))
    return ()=> controller.abort()
  },[q])

  return (
    <div>
      <div className="sticky top-0 bg-white py-4 border-b z-10">
        <div className="container mx-auto px-4">
          <div className="flex gap-2">
            <input value={q} onChange={e=>setQ(e.target.value)} className="flex-1 border rounded-base px-4 py-2" placeholder="Search companies" />
            <button onClick={()=>{}} className="px-4 py-2 bg-primary text-white rounded-base">Search</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        <aside className="md:col-span-1">
          <div className="card p-4">
            <h4 className="font-semibold">Filters</h4>
            <div className="mt-2 text-sm soft-muted">Country, status, industry, registration date</div>
          </div>
        </aside>

        <section className="md:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {loading && <div className="soft-muted">Loading…</div>}
            {!loading && results.length === 0 && (
              <div className="card p-6 text-center soft-muted">
                <div className="max-w-md mx-auto">
                  <div className="mx-auto w-full">
                    <EmptyStateIllustration className="mx-auto mb-4 w-full max-w-xs" />
                    <div className="text-lg font-semibold">Start typing to search companies</div>
                    <div className="soft-muted mt-1">Try company name, registration number, or domain</div>
                  </div>
                </div>
              </div>
            )}
            {results.map(r=> <CompanyCard key={r.id} company={r} />)}
          </div>

          <div className="mt-6 text-center soft-muted">Pagination / Infinite Scroll placeholder</div>
        </section>
      </div>
    </div>
  )
}
