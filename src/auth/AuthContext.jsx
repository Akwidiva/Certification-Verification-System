import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }){
  const [user, setUser] = useState(()=>{
    try{
      const raw = localStorage.getItem('cvs_user')
      console.log('AuthProvider initialized. User from localStorage:', raw)
      return raw ? JSON.parse(raw) : null
    }catch{
      return null
    }
  })

  useEffect(()=>{
    if (user) {
      console.log('User updated. Saving to localStorage:', user)
      localStorage.setItem('cvs_user', JSON.stringify(user))
    } else {
      console.log('User cleared. Removing from localStorage.')
      localStorage.removeItem('cvs_user')
    }
  }, [user])

  const login = (role, name = '') => {
    console.log('Login called. Role:', role, 'Name:', name)
    setUser({ role, name })
  }

  const logout = () => {
    console.log('Logout called.')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  return useContext(AuthContext)
}
