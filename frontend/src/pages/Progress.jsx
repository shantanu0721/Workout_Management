import { useContext } from "react"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts"

import AppLayout from "../layouts/AppLayout"

import { WorkoutContext } from "../context/WorkoutContext"

function Progress() {

  const { workouts } =
    useContext(WorkoutContext)

  /* Total Calories */

  const totalCalories =
    workouts.reduce(
      (acc, workout) =>
        acc + Number(workout.calories || 0),
      0
    )

  /* Weekly Consistency */

  const consistency =
    workouts.length >= 7
      ? "95%"
      : workouts.length >= 5
      ? "82%"
      : workouts.length >= 3
      ? "68%"
      : "40%"

  /* Streak */

  const streak =
    workouts.length >= 7
      ? "15 Days"
      : workouts.length >= 5
      ? "10 Days"
      : workouts.length >= 3
      ? "5 Days"
      : "2 Days"

  /* Workout Frequency Chart */

  const frequencyData = [
    {
      day: "Mon",
      workouts: workouts.length >= 1 ? 1 : 0
    },
    {
      day: "Tue",
      workouts: workouts.length >= 2 ? 1 : 0
    },
    {
      day: "Wed",
      workouts: workouts.length >= 3 ? 1 : 0
    },
    {
      day: "Thu",
      workouts: workouts.length >= 4 ? 1 : 0
    },
    {
      day: "Fri",
      workouts: workouts.length >= 5 ? 1 : 0
    },
    {
      day: "Sat",
      workouts: workouts.length >= 6 ? 1 : 0
    },
    {
      day: "Sun",
      workouts: workouts.length >= 7 ? 1 : 0
    },
  ]

  /* Calories Trend */

  const calorieTrend = workouts.map(
    (workout, index) => ({
      workout: `W${index + 1}`,
      calories: Number(workout.calories)
    })
  )

  return (
    <AppLayout>

      <h1 className="text-5xl font-bold mb-10">
        Progress Analytics
      </h1>

      {/* Stats */}

      <div className="grid md:grid-cols-3 gap-6 mb-12">

        <div className="bg-white/5 border border-cyan-400/10 rounded-3xl p-6">

          <h2 className="text-gray-400 mb-2">
            Workout Streak
          </h2>

          <p className="text-5xl font-bold text-cyan-400">
            {streak}
          </p>

        </div>

        <div className="bg-white/5 border border-purple-400/10 rounded-3xl p-6">

          <h2 className="text-gray-400 mb-2">
            Total Calories
          </h2>

          <p className="text-5xl font-bold text-purple-400">
            {totalCalories}
          </p>

        </div>

        <div className="bg-white/5 border border-pink-400/10 rounded-3xl p-6">

          <h2 className="text-gray-400 mb-2">
            Weekly Consistency
          </h2>

          <p className="text-5xl font-bold text-pink-400">
            {consistency}
          </p>

        </div>

      </div>

      {/* Workout Frequency */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-12">

        <h2 className="text-4xl font-bold mb-8">
          Weekly Workout Frequency
        </h2>

        <div className="h-[350px]">

          <ResponsiveContainer width="100%" height="100%">

            <BarChart data={frequencyData}>

              <XAxis
                dataKey="day"
                stroke="#888"
              />

              <YAxis stroke="#888" />

              <Tooltip />

              <Bar
                dataKey="workouts"
                fill="#22d3ee"
                radius={[10, 10, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Calories Trend */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

        <h2 className="text-4xl font-bold mb-8">
          Calories Burn Trend
        </h2>

        <div className="h-[350px]">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={calorieTrend}>

              <XAxis
                dataKey="workout"
                stroke="#888"
              />

              <YAxis stroke="#888" />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="calories"
                stroke="#c084fc"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

    </AppLayout>
  )
}

export default Progress