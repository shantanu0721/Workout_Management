import {
  useState,
  useContext
} from "react"

import {
  Link,
  useNavigate
} from "react-router-dom"

import {
  AuthContext
} from "../context/AuthContext"

function AppLayout({ children }) {

  const [sidebarOpen, setSidebarOpen] =
    useState(false)

  const {
    logout,
    user
  } = useContext(AuthContext)

  const navigate = useNavigate()

  const handleLogout = () => {

    logout()

    navigate("/login")
  }

  return (
    <div className="min-h-screen bg-black text-white flex">

      {/* Mobile Hamburger */}

      <button
        onClick={() =>
          setSidebarOpen(!sidebarOpen)
        }
        className="md:hidden fixed top-5 left-5 z-50 bg-white/10 border border-white/10 p-3 rounded-xl backdrop-blur-lg"
      >
        ☰
      </button>

      {/* Sidebar */}

      <div
        className={`
          fixed md:static top-0 left-0 h-screen w-64 bg-black border-r border-white/10
          transform transition-transform duration-300 z-40
          ${sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"}
          md:translate-x-0
        `}
      >

        <div className="flex flex-col h-full p-6">

          {/* Logo */}

          <div className="mb-10">

            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              FitAI
            </h1>

            {/* User Info */}

            {user && (

              <div className="mt-5 bg-white/5 border border-white/10 rounded-2xl p-4">

                <p className="text-gray-400 text-sm mb-1">
                  Welcome Back
                </p>

                <h2 className="text-lg font-semibold text-cyan-400">
                  {user.username}
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  {user.email}
                </p>

              </div>

            )}

          </div>

          {/* Navigation */}

          <div className="space-y-4 flex-1">

            <Link
              to="/dashboard"
              className="block px-4 py-3 rounded-2xl hover:bg-white/10 transition"
            >
              Dashboard
            </Link>

            <Link
              to="/add-workout"
              className="block px-4 py-3 rounded-2xl hover:bg-white/10 transition"
            >
              Add Workout
            </Link>

            <Link
              to="/progress"
              className="block px-4 py-3 rounded-2xl hover:bg-white/10 transition"
            >
              Progress
            </Link>

            <Link
              to="/ai-plans"
              className="block px-4 py-3 rounded-2xl hover:bg-white/10 transition"
            >
              AI Plans
            </Link>

          </div>

          {/* Logout */}

          <button
            onClick={handleLogout}
            className="w-full py-3 rounded-2xl bg-red-500/20 border border-red-500/20 text-red-400 hover:bg-red-500/30 transition"
          >
            Logout
          </button>

        </div>

      </div>

      {/* Main Content */}

      <div className="flex-1 px-6 py-8 overflow-y-auto">

        <div className="max-w-7xl mx-auto md:mt-0 mt-16">
          {children}
        </div>

      </div>

    </div>
  )
}

export default AppLayout