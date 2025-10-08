export default function handler(req, res){
  const { id } = req.query
  // return mock data for demo
  res.status(200).json({
    id,
    name: `Sample Company ${id}`,
    reg: `REG${1000+Number(id||1)}`,
    date: '2012-03-15',
    country: 'United Kingdom',
    address: '1 Business Street, London',
    officers: [
      { name: 'Jane Doe', role: 'Director' },
      { name: 'John Smith', role: 'Secretary' }
    ],
    filings: [ { id: 'f1', title: 'Annual Return 2023' } ]
  })
}
