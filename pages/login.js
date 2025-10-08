import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Login(){
  const router = useRouter()
  return (
    <>
      <Head>
        <title>Login — BizLookup</title>
      </Head>
      <div className="max-w-md mx-auto bg-white p-6 rounded">
        <h3 className="text-lg font-semibold">Sign in</h3>
        <form onSubmit={(e)=>{e.preventDefault(); router.push('/')}} className="mt-4 space-y-3">
          <input className="w-full border px-3 py-2 rounded" placeholder="Email" />
          <input className="w-full border px-3 py-2 rounded" placeholder="Password" type="password" />
          <button className="w-full bg-primary text-white py-2 rounded">Sign in</button>
        </form>
  <p className="mt-4 text-sm">Don’t have an account? <Link href="/register" className="text-primary">Register</Link></p>
      </div>
    </>
  )
}
