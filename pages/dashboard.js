import Head from 'next/head'

export default function Dashboard(){
  return (
    <>
      <Head>
        <title>Dashboard — BizLookup</title>
      </Head>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="col-span-2 bg-white p-6 rounded">Welcome back — Recent searches will show here.</div>
        <div className="bg-white p-6 rounded">Account summary</div>
      </div>
    </>
  )
}
