import { motion } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

export default function Testimonials(){
  const items = [
    {text: 'Fast and reliable company data.', author: 'Legal Team'},
    {text: 'Saved our research hours.', author: 'Compliance Lead'},
    {text: 'Great coverage across registries.', author: 'Researcher'},
    {text: 'Easy to integrate with our tools.', author: 'CTO'},
    {text: 'Easy to integrate with our tools.', author: 'CTO'},
    {text: 'Easy to integrate with our tools.', author: 'CTO'},
  ]
  const ref = useRef()
  const [auto, setAuto] = useState(true)

  function scrollBy(offset){
    if(!ref.current) return
    ref.current.scrollBy({ left: offset, behavior: 'smooth' })
  }

  useEffect(()=>{
    let id
    if(auto){
      id = setInterval(()=>{
        scrollBy(260)
      }, 3000)
    }
    return ()=> clearInterval(id)
  },[auto])

  useEffect(()=>{
    function onKey(e){
      if(e.key === 'ArrowLeft') scrollBy(-260)
      if(e.key === 'ArrowRight') scrollBy(260)
    }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  },[])

  return (
    <section className="py-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">What customers say</h3>
        <div className="flex gap-2 testimonial-nav">
          <button aria-label="Prev" onClick={()=>scrollBy(-260)}>&larr;</button>
          <button aria-label="Next" onClick={()=>scrollBy(260)}>&rarr;</button>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto hide-scrollbar" ref={ref} onMouseEnter={()=>setAuto(false)} onMouseLeave={()=>setAuto(true)} onFocus={()=>setAuto(false)} onBlur={()=>setAuto(true)} tabIndex={0}>
        <div className="flex gap-4 pb-2">
          {items.map((t,i)=> (
            <motion.blockquote key={i} whileHover={{ y:-6 }} transition={{ duration: 0.28 }} className="card p-4 min-w-[240px] flex-shrink-0">
              <p className="">{t.text}</p>
              <footer className="mt-3 text-sm soft-muted">— {t.author}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
