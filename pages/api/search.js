export default function handler(req, res){
  const { q } = req.query
  const results = new Array(12).fill(0).map((_,i)=>({
    id: i+1,
    name: q ? `${q} ${i+1}` : `Sample Company ${i+1}`,
    reg: `REG${1000+i}`,
    country: ['United Kingdom','United States','Germany'][i%3],
    status: i%2? 'Active':'Dissolved'
  }))

  res.status(200).json({ results })
}
