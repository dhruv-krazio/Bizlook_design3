import Head from 'next/head'

export default function Contact(){
  return (
    <>
      <Head>
        <title>Contact — BizLookup</title>
      </Head>
      <div className="max-w-2xl mx-auto bg-white p-6 rounded">
        <h2 className="text-xl font-semibold">Contact support</h2>
        <p className="text-sm text-gray-600 mt-2">Send us a message and we'll get back to you.</p>
        <form className="mt-4 space-y-3">
          <input className="w-full border px-3 py-2 rounded" placeholder="Your email" />
          <textarea className="w-full border px-3 py-2 rounded" rows="5" placeholder="Message"></textarea>
          <button className="bg-primary text-white px-4 py-2 rounded">Send</button>
        </form>
      </div>
    </>
  )
}
