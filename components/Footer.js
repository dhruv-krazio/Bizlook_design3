import Link from 'next/link'
import ShieldIcon from './icons/ShieldIcon'
import BriefcaseIcon from './icons/BriefcaseIcon'

export default function Footer(){
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="font-bold mb-2">BizLookup</h4>
          <p className="text-sm soft-muted">Official company registry data, simplified.</p>
        </div>
        <div>
          <h5 className="font-semibold">Product</h5>
          <ul className="text-sm soft-muted mt-2 space-y-1">
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/dashboard">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold">Company</h5>
          <ul className="text-sm soft-muted mt-2 space-y-1">
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a className="p-2 rounded-base bg-white border hover:shadow-sm inline-flex items-center"><ShieldIcon /></a>
            <a className="p-2 rounded-base bg-white border hover:shadow-sm inline-flex items-center"><BriefcaseIcon /></a>
          </div>
        </div>
      </div>
      <div className="border-t bg-white py-4">
        <div className="container mx-auto px-4 text-sm soft-muted">© {new Date().getFullYear()} BizLookup — Data from public registries</div>
      </div>
    </footer>
  )
}
