import { motion } from 'framer-motion'

function Flag({country}){
  // simple colored circle to simulate a flag
  const colors = { 'United Kingdom':'#012169', 'United States':'#b22234', 'Germany':'#000', 'France':'#0055A4' }
  return <div className="w-8 h-8 rounded-full flex items-center justify-center text-white" style={{ background: colors[country] || '#6b7280' }}>{country?.slice(0,2).toUpperCase()}</div>
}

export default function FeaturedCountry({country}){
  return (
    <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.28 }} className="card p-4 cursor-pointer card-hover">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Flag country={country?.name} />
          <div>
            <div className="font-semibold">{country?.name || 'United Kingdom'}</div>
            <div className="text-sm soft-muted">Registry: Companies House</div>
          </div>
        </div>
        <div className="text-sm font-semibold">{country?.count || '12M'}</div>
      </div>
    </motion.div>
  )
}
