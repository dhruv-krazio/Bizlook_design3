import { useState } from 'react'
import { useRouter } from 'next/router'
import { useAuth } from '../lib/useAuth'

export default function Auth(){
  const [isLogin,setIsLogin] = useState(true)
  const [email,setEmail] = useState('')
  const router = useRouter()
  const { login } = useAuth()

  function submit(e){
    e?.preventDefault()
    if(!email) return
    login(email)
    router.push('/dashboard')
  }

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={submit} className="card p-6">
        <h2 className="text-xl font-semibold">{isLogin ? 'Sign in' : 'Create account'}</h2>
        <div className="mt-4">
          <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full border rounded-base px-3 py-2" placeholder="Email" />
          <input className="w-full border rounded-base px-3 py-2 mt-3" placeholder="Password" type="password" />
        </div>

        <div className="mt-4 flex gap-2">
          <button type="submit" className="px-4 py-2 bg-primary text-white rounded-base">{isLogin? 'Sign in' : 'Register'}</button>
          <button type="button" className="px-4 py-2 border rounded-base" onClick={()=>setIsLogin(!isLogin)}>{isLogin? 'Switch to Register': 'Switch to Sign in'}</button>
        </div>

        <div className="mt-4 text-center">
          <button type="button" onClick={()=>{ setEmail('jane@example.com'); login('jane@example.com'); router.push('/dashboard') }} className="px-4 py-2 bg-white border rounded-base inline-flex items-center gap-2"> 
            Continue with Google
          </button>
        </div>
      </form>
    </div>
  )
}
