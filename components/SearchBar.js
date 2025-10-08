import { useState } from 'react'
import { useRouter } from 'next/router'

export default function SearchBar({initialQuery=''}){
  const [q, setQ] = useState(initialQuery)
  const router = useRouter()

  function submit(e){
    e.preventDefault()
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <form onSubmit={submit} className="w-full">
      <div className="flex gap-2">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search companies, industries..." className="flex-1 px-4 py-2 border rounded-md" />
        <button className="bg-primary text-white px-4 py-2 rounded-md">Search</button>
      </div>
    </form>
  )
}
