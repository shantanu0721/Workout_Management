import { createContext, useEffect, useState } from "react"

export const AuthContext = createContext()

function AuthProvider({ children }) {

  const [user, setUser] = useState(null)

  useEffect(() => {

    const savedUser =
      localStorage.getItem("loggedInUser")

    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }

  }, [])

  const register = (userData) => {

    localStorage.setItem(
      "registeredUser",
      JSON.stringify(userData)
    )
  }

  const login = (email, password) => {

    const registeredUser =
      JSON.parse(localStorage.getItem("registeredUser"))

    if (
      registeredUser &&
      registeredUser.email === email &&
      registeredUser.password === password
    ) {

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(registeredUser)
      )

      setUser(registeredUser)

      return true
    }

    return false
  }

  const logout = () => {

    localStorage.removeItem("loggedInUser")

    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider