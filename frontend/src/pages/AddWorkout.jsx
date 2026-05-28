import { useState, useContext } from "react"

import { toast } from "react-toastify"

import AppLayout from "../layouts/AppLayout"

import { WorkoutContext } from "../context/WorkoutContext"

function AddWorkout() {

  const { addWorkout } =
    useContext(WorkoutContext)

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    duration: "",
    calories: "",
    date: ""
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {

    e.preventDefault()

    addWorkout(formData)

    toast.success("Workout Added!")

    setFormData({
      name: "",
      category: "",
      duration: "",
      calories: "",
      date: ""
    })
  }

  return (
    <AppLayout>

      <h1 className="text-5xl font-bold mb-10">
        Add Workout
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6"
      >

        <input
          type="text"
          name="name"
          placeholder="Workout Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Workout Category"
          value={formData.category}
          onChange={handleChange}
          className="w-full bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
          required
        />

        <input
          type="number"
          name="duration"
          placeholder="Duration (minutes)"
          value={formData.duration}
          onChange={handleChange}
          className="w-full bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
          required
        />

        <input
          type="number"
          name="calories"
          placeholder="Calories Burned"
          value={formData.calories}
          onChange={handleChange}
          className="w-full bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
          required
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
          required
        />

        <button
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold hover:scale-[1.02] transition-all duration-300"
        >
          Add Workout
        </button>

      </form>

    </AppLayout>
  )
}

export default AddWorkout