export default function Pagination({page=1, total=1, onPage}){
  const pages = Array.from({length: total}).map((_,i)=>i+1)
  return (
    <div className="flex items-center gap-2">
      {pages.map(p => (
        <button key={p} onClick={()=>onPage?.(p)} className={`px-3 py-1 rounded ${p===page ? 'bg-primary text-white' : 'bg-white border'}`}>{p}</button>
      ))}
    </div>
  )
}
