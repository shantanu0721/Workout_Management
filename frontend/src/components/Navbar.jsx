import { useContext } from "react"

import { Link } from "react-router-dom"

import { AuthContext } from "../context/AuthContext"

function Navbar() {

  const { user } =
    useContext(AuthContext)

  return (
    <nav className="fixed top-0 left-0 w-full flex items-center justify-between px-10 py-6 bg-black/20 backdrop-blur-md border-b border-white/10 z-50">

      {/* Logo */}

      <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        FitAI
      </h1>

      {/* Navigation */}

      <div className="flex gap-6 text-gray-300 items-center">

        <Link
          to="/"
          className="hover:text-cyan-400 transition"
        >
          Home
        </Link>

        {user ? (

          <Link
            to="/dashboard"
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-semibold hover:scale-105 transition-all duration-300"
          >
            Go To Dashboard
          </Link>

        ) : (

          <Link
            to="/login"
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-semibold hover:scale-105 transition-all duration-300"
          >
            Get Started
          </Link>

        )}

      </div>

    </nav>
  )
}

export default Navbar