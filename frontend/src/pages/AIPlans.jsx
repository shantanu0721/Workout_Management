import { useState } from "react"

import AppLayout from "../layouts/AppLayout"

function AIPlans() {

  const [formData, setFormData] = useState({
    age: "",
    gender: "Male",
    height: "",
    weight: "",
    activity: "Moderate",
    goal: "Muscle Gain",
    workoutDays: "4"
  })

  const [result, setResult] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const generatePlan = (e) => {

    e.preventDefault()

    const heightInMeters =
      formData.height / 100

    const bmi =
      (
        formData.weight /
        (heightInMeters * heightInMeters)
      ).toFixed(1)

    let bmiCategory = ""

    if (bmi < 18.5) {
      bmiCategory = "Underweight"
    }
    else if (bmi < 25) {
      bmiCategory = "Normal"
    }
    else if (bmi < 30) {
      bmiCategory = "Overweight"
    }
    else {
      bmiCategory = "Obese"
    }

    let calories = 2000

    if (formData.goal === "Muscle Gain") {
      calories += 400
    }

    if (formData.goal === "Fat Loss") {
      calories -= 300
    }

    let plan = []

const days =
  parseInt(formData.workoutDays)

if (
  formData.goal === "Muscle Gain" &&
  bmi < 25
) {

  if (days >= 5) {

    plan = [
      "Monday → Chest + Triceps",
      "Tuesday → Back + Biceps",
      "Wednesday → Legs",
      "Thursday → Shoulders",
      "Friday → Arms + Core"
    ]
  }

  else {

    plan = [
      "Monday → Upper Body",
      "Tuesday → Lower Body",
      "Thursday → Push Workout",
      "Friday → Pull Workout"
    ]
  }
}

else if (
  formData.goal === "Fat Loss" &&
  bmi >= 25
) {

  if (days >= 5) {

    plan = [
      "Monday → HIIT + Core",
      "Tuesday → Cardio",
      "Wednesday → Upper Body",
      "Thursday → Lower Body",
      "Friday → Full Body HIIT"
    ]
  }

  else {

    plan = [
      "Monday → Cardio + Core",
      "Wednesday → Full Body Workout",
      "Friday → HIIT Training"
    ]
  }
}

else {

  plan = [
    "Monday → Full Body Workout",
    "Wednesday → Strength + Cardio",
    "Friday → Recovery + Mobility"
  ]
}

    let insight = ""

if (formData.goal === "Fat Loss") {

  insight =
    "Your BMI indicates that reducing body fat through a calorie deficit, cardio training, and consistent activity will help improve overall fitness and endurance."

}

else if (formData.goal === "Muscle Gain") {

  insight =
    "Your body profile suggests focusing on progressive overload, strength training, and increased protein intake to maximize muscle growth."

}

else {

  insight =
    "Your current goal focuses on maintaining overall fitness through balanced strength training, cardio, and recovery sessions."
}

setResult({
  bmi,
  bmiCategory,
  calories,
  plan,
  insight
})
  }

  return (
    <AppLayout>

      <h1 className="text-5xl font-bold mb-10">
        AI Workout Planner
      </h1>

      {/* Form */}

      <form
        onSubmit={generatePlan}
        className="grid md:grid-cols-2 gap-6 bg-white/5 border border-white/10 rounded-3xl p-8"
      >

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          className="bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
          required
        />

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
        >
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          type="number"
          name="height"
          placeholder="Height (cm)"
          value={formData.height}
          onChange={handleChange}
          className="bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
          required
        />

        <input
          type="number"
          name="weight"
          placeholder="Weight (kg)"
          value={formData.weight}
          onChange={handleChange}
          className="bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
          required
        />

        <select
          name="activity"
          value={formData.activity}
          onChange={handleChange}
          className="bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
        >
          <option>Sedentary</option>
          <option>Moderate</option>
          <option>Active</option>
        </select>

        <select
          name="goal"
          value={formData.goal}
          onChange={handleChange}
          className="bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
        >
          <option>Muscle Gain</option>
          <option>Fat Loss</option>
          <option>Maintenance</option>
        </select>

        <select
          name="workoutDays"
          value={formData.workoutDays}
          onChange={handleChange}
          className="bg-black border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 md:col-span-2"
        >
          <option value="3">3 Days / Week</option>
          <option value="4">4 Days / Week</option>
          <option value="5">5 Days / Week</option>
          <option value="6">6 Days / Week</option>
        </select>

        <button className="md:col-span-2 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold hover:scale-[1.02] transition-all duration-300">

          Generate AI Plan

        </button>

      </form>

      {/* Results */}

      {result && (

        <div className="mt-12 space-y-8">

          {/* Analysis Cards */}

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white/5 border border-cyan-400/10 rounded-3xl p-6">
              <h2 className="text-gray-400 mb-2">
                BMI
              </h2>

              <p className="text-4xl font-bold text-cyan-400">
                {result.bmi}
              </p>
            </div>

            <div className="bg-white/5 border border-purple-400/10 rounded-3xl p-6">
              <h2 className="text-gray-400 mb-2">
                Body Status
              </h2>

              <p className="text-3xl font-bold text-purple-400">
                {result.bmiCategory}
              </p>
            </div>

            <div className="bg-white/5 border border-pink-400/10 rounded-3xl p-6">
              <h2 className="text-gray-400 mb-2">
                Daily Calories
              </h2>

              <p className="text-4xl font-bold text-pink-400">
                {result.calories}
              </p>
            </div>

          </div>

          {/* AI Plan */}

          <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/20 rounded-3xl p-8">

            <h2 className="text-3xl font-bold mb-6">
              AI Recommended Plan
            </h2>

            <div className="space-y-4">

              {result.plan.map((item, index) => (

                <div
                  key={index}
                  className="bg-black/30 border border-white/10 rounded-2xl p-4"
                >
                  {item}
                </div>

              ))}

            </div>

          </div>
          {/* AI Insights */}

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h2 className="text-3xl font-bold mb-4">
                AI Insights
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed">
                {result.insight}
            </p>

            </div>

        </div>

      )}

    </AppLayout>
  )
}

export default AIPlans