export default function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { item } = req.body || {}
  // simulate success
  res.status(200).json({ success: true, orderId: 'ORD'+Math.floor(Math.random()*900000+100000), item })
}
