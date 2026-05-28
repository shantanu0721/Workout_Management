import { useContext, useState } from "react"
import { useNavigate, Link } from "react-router-dom"

import { toast } from "react-toastify"

import { AuthContext } from "../context/AuthContext"

function Login() {

  const { login } = useContext(AuthContext)

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const success = login(
      formData.email,
      formData.password
    )

    if (success) {

      toast.success("Login Successful!")

      setTimeout(() => {
        navigate("/dashboard")
      }, 1500)

    } else {

      toast.error("Invalid Credentials")
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">

        <h1 className="text-4xl font-bold mb-8 text-center">
          Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <div>

            <label className="block mb-2 text-gray-300">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              required
            />

          </div>

          <div>

            <label className="block mb-2 text-gray-300">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              required
            />

          </div>

          <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold hover:scale-[1.02] transition-all duration-300">

            Login

          </button>

        </form>

        <p className="text-center text-gray-400 mt-6">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-cyan-400 hover:underline"
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  )
}

export default Login