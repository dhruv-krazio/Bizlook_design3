import { useState } from 'react'

export default function Accordion({items}){
  const [open, setOpen] = useState(null)
  return (
    <div className="space-y-2">
      {items.map(it => (
        <div key={it.id} className="border rounded">
          <button className="w-full text-left px-4 py-3" onClick={()=>setOpen(open===it.id ? null : it.id)}>
            <div className="flex justify-between items-center">
              <div>{it.title}</div>
              <div>{open===it.id ? '−' : '+'}</div>
            </div>
          </button>
          {open===it.id && <div className="px-4 py-3 border-t">{it.content}</div>}
        </div>
      ))}
    </div>
  )
}
