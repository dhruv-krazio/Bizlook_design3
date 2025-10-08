import { useState, useEffect } from 'react'

export function useAuth(){
  const [user, setUser] = useState(null)

  useEffect(()=>{
    try{
      const raw = localStorage.getItem('demo_user')
      if(raw) setUser(JSON.parse(raw))
    }catch(e){}
  },[])

  function login(email){
    const u = { email, name: email.split('@')[0] }
    localStorage.setItem('demo_user', JSON.stringify(u))
    setUser(u)
  }

  function logout(){
    localStorage.removeItem('demo_user')
    setUser(null)
  }

  return { user, login, logout }
}
