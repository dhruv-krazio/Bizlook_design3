import { motion } from 'framer-motion'

export default function PricingCard({title, price, features, highlight=false}){
  return (
    <motion.div whileHover={{scale: 1.03}} className={`p-6 rounded-lg shadow-md ${highlight ? 'border-2 border-primary' : 'border'}`}>
      <h4 className="text-lg font-semibold">{title}</h4>
      <div className="mt-4 text-3xl font-bold">{price}</div>
      <ul className="mt-4 space-y-2">
        {features.map(f => <li key={f} className="text-sm">• {f}</li>)}
      </ul>
      <button className="mt-6 w-full bg-primary text-white py-2 rounded-md">Choose</button>
    </motion.div>
  )
}
