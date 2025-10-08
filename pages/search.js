import Head from 'next/head'
import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import CountryFilterDropdown from '../components/CountryFilterDropdown'
import CompanyCard from '../components/CompanyCard'
import companies from '../data/mockCompanies'

export default function Search(){
  const [country, setCountry] = useState('')
  const [query, setQuery] = useState('')
  const filtered = companies.filter(c => (!country || c.country===country) && (!query || c.name.toLowerCase().includes(query.toLowerCase())))

  return (
    <>
      <Head>
        <title>Search — BizLookup</title>
      </Head>

      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6 px-4">
        <aside className="md:col-span-1">
          <div className="sticky top-6 space-y-4">
            <div className="bg-white p-4 rounded">
              <h4 className="font-semibold">Filters</h4>
              <div className="mt-3">
                <CountryFilterDropdown value={country} onChange={setCountry} />
              </div>
            </div>
          </div>
        </aside>
        <section className="md:col-span-3">
          <div className="bg-white p-4 rounded mb-4">
            <SearchBar initialQuery={query} />
          </div>

          <div className="space-y-4">
            {filtered.length ? filtered.map(c=> <CompanyCard key={c.id} company={c} />) : (
              <div className="bg-white p-8 rounded text-center">No results — try another query</div>
            )}
          </div>

        </section>
      </div>
    </>
  )
}
