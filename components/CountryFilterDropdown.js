export default function CountryFilterDropdown({value, onChange}){
  const countries = ['United States','Canada','Germany','France','United Kingdom']
  return (
    <select value={value} onChange={e=>onChange?.(e.target.value)} className="border px-3 py-2 rounded">
      <option value="">All countries</option>
      {countries.map(c => <option key={c} value={c}>{c}</option>)}
    </select>
  )
}
