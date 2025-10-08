import Head from 'next/head'
import { useRouter } from 'next/router'

export default function Register(){
  const router = useRouter()
  return (
    <>
      <Head>
        <title>Register — BizLookup</title>
      </Head>
      <div className="max-w-md mx-auto bg-white p-6 rounded">
        <h3 className="text-lg font-semibold">Create account</h3>
        <form onSubmit={(e)=>{e.preventDefault(); router.push('/')}} className="mt-4 space-y-3">
          <input className="w-full border px-3 py-2 rounded" placeholder="Full name" />
          <input className="w-full border px-3 py-2 rounded" placeholder="Email" />
          <input className="w-full border px-3 py-2 rounded" placeholder="Password" type="password" />
          <button className="w-full bg-primary text-white py-2 rounded">Create account</button>
        </form>
      </div>
    </>
  )
}
