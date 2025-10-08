import Link from 'next/link'
import { motion } from 'framer-motion'
import design from '../config/designConfig'

export default function CompanyCard({company}){
  return (
    <motion.div whileHover={design.motion.hover} className="card p-4">
      <div className="flex items-start gap-4">
        <img src={company.image} alt="company" className="w-16 h-16 object-cover rounded-md" />
        <div>
          <h3 className="font-semibold">{company.name}</h3>
          <p className="text-sm text-gray-600">{company.industry} — {company.country}</p>
          <p className="mt-2 text-sm text-gray-700">{company.description}</p>
          <div className="mt-3">
            <Link href={`/company/${company.id}`} className="text-primary text-sm">View details →</Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
