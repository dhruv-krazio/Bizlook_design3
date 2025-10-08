import { useState } from 'react'

export default function Tabs({tabs}){
  const [active, setActive] = useState(tabs[0].id)
  return (
    <div>
      <div className="flex gap-2 border-b">
        {tabs.map(t => (
          <button key={t.id} onClick={()=>setActive(t.id)} className={`px-4 py-2 ${active===t.id ? 'border-b-2 border-primary' : 'text-gray-600'}`}>
            {t.title}
          </button>
        ))}
      </div>
      <div className="mt-4">
        {tabs.map(t => active===t.id && (<div key={t.id}>{t.content}</div>))}
      </div>
    </div>
  )
}
