import Head from 'next/head'
import { useRouter } from 'next/router'
import companies from '../../data/mockCompanies'
import Tabs from '../../components/Tabs'
import Accordion from '../../components/Accordion'
import Button from '../../components/Button'

export default function CompanyDetail(){
  const router = useRouter()
  const { id } = router.query
  const company = companies.find(c=>c.id===id) || companies[0]

  const tabs = [
    { id: 'overview', title: 'Overview', content: (
      <div>
        <p className="text-sm text-gray-600">{company.description}</p>
        <div className="mt-3 grid md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded">Reg number: 123456</div>
          <div className="bg-white p-4 rounded">Incorporated: 2001-05-16</div>
        </div>
      </div>
    )},
    { id: 'officers', title: 'Officers', content: (
      <div>
        <ul className="list-disc pl-5">
          <li>John Doe — CEO</li>
          <li>Jane Smith — CFO</li>
        </ul>
      </div>
    )},
    { id: 'filings', title: 'Filings', content: (
      <Accordion items={[{id:'f1', title:'Accounts 2023', content:<div>PDF (mock)</div>},{id:'f2', title:'Annual Return', content:<div>PDF (mock)</div>}]} />
    )},
    { id: 'related', title: 'Related', content: (<div>Related companies list (mock)</div>) }
  ]

  return (
    <>
      <Head>
        <title>{company.name} — BizLookup</title>
        <meta name="description" content={company.description} />
      </Head>
      <div className="bg-white p-6 rounded">
        <nav className="text-sm text-gray-500 mb-4">Home / Search / {company.name}</nav>
        <div className="flex gap-6">
          <img src={company.image} className="w-40 h-40 object-cover rounded" />
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{company.name} <span className="ml-2 inline-block px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">Active</span></h1>
            <p className="mt-2 text-gray-600">{company.industry} • {company.country}</p>

            <div className="mt-4">
              <Tabs tabs={tabs} />
            </div>
          </div>

          <aside className="w-64">
            <div className="bg-white p-4 rounded mb-4">
              <h4 className="font-semibold">Download Official Extract</h4>
              <p className="text-sm text-gray-600 mt-2">Certified document from registry.</p>
              <div className="mt-4">
                <div className="text-xl font-bold">$9.99</div>
                <Button className="mt-3">Buy document</Button>
              </div>
            </div>

            <div className="bg-white p-4 rounded text-sm text-gray-600">Source: Official Registry (mock)</div>
          </aside>
        </div>
      </div>
    </>
  )
}
