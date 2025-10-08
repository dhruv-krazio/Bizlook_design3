import { motion } from 'framer-motion'
import Link from 'next/link'
import DownloadIcon from './icons/DownloadIcon'
import BriefcaseIcon from './icons/BriefcaseIcon'

export default function CompanyCard({company}){
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.32 }} className="card p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{company?.name || 'Company Name'}</h3>
            <div className={`px-2 py-1 text-xs rounded-base ${company?.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>{company?.status || 'Active'}</div>
          </div>
          <div className="text-sm soft-muted mt-2">Reg: {company?.reg || '123456'}</div>
          <div className="text-sm soft-muted">{company?.country || 'United Kingdom'}</div>
        </div>
        <div className="flex flex-col items-end gap-3">
          <button className="flex items-center gap-2 text-sm px-3 py-1 rounded-base border">
            <BriefcaseIcon /> Purchase
          </button>
          <Link href={`/company/${company?.id || '1'}`} className="inline-flex items-center gap-2 text-primary text-sm">View</Link>
        </div>
      </div>
    </motion.div>
  )
}
