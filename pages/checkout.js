import Head from 'next/head'

export default function Checkout(){
  return (
    <>
      <Head>
        <title>Checkout — BizLookup</title>
      </Head>
      <div className="max-w-2xl mx-auto bg-white p-6 rounded">
        <h3 className="text-lg font-semibold">Checkout (dummy)</h3>
        <p className="text-sm text-gray-600">This page simulates a checkout flow for demo purposes.</p>
        <div className="mt-4">
          <label className="block text-sm">Card</label>
          <input className="w-full border px-3 py-2 rounded" placeholder="Card number" />
        </div>
        <button className="mt-4 bg-primary text-white px-4 py-2 rounded">Pay</button>
      </div>
    </>
  )
}
