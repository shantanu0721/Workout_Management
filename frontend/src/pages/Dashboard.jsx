import { useContext } from "react"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

import { Link } from "react-router-dom"

import AppLayout from "../layouts/AppLayout"

import { WorkoutContext } from "../context/WorkoutContext"

function Dashboard() {

  const {
    workouts,
    deleteWorkout
  } = useContext(WorkoutContext)

  const totalWorkouts =
    workouts.length

  const caloriesBurned =
    workouts.reduce(
      (acc, workout) =>
        acc + Number(workout.calories || 0),
      0
    )

  const streak =
    workouts.length >= 5
      ? "12 Days"
      : workouts.length >= 3
      ? "5 Days"
      : workouts.length >= 1
      ? "2 Days"
      : "0 Day"

  const weeklyData = [
    { day: "Mon", workouts: 2 },
    { day: "Tue", workouts: 3 },
    { day: "Wed", workouts: 1 },
    { day: "Thu", workouts: 4 },
    { day: "Fri", workouts: 2 },
    { day: "Sat", workouts: 5 },
    { day: "Sun", workouts: 3 },
  ]

  return (
    <AppLayout>

      <h1 className="text-5xl font-bold mb-10">
        Dashboard
      </h1>

      {/* Stats */}

      <div className="grid md:grid-cols-3 gap-6 mb-12">

        <div className="bg-white/5 border border-cyan-400/10 rounded-3xl p-6">

          <h2 className="text-gray-400 mb-2">
            Total Workouts
          </h2>

          <p className="text-5xl font-bold text-cyan-400">
            {totalWorkouts}
          </p>

        </div>

        <div className="bg-white/5 border border-purple-400/10 rounded-3xl p-6">

          <h2 className="text-gray-400 mb-2">
            Calories Burned
          </h2>

          <p className="text-5xl font-bold text-purple-400">
            {caloriesBurned}
          </p>

        </div>

        <div className="bg-white/5 border border-pink-400/10 rounded-3xl p-6">

          <h2 className="text-gray-400 mb-2">
            Workout Streak
          </h2>

          <p className="text-5xl font-bold text-pink-400">
            {streak}
          </p>

        </div>

      </div>

      {/* Analytics */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-12">

        <h2 className="text-4xl font-bold mb-8">
          Weekly Analytics
        </h2>

        <div className="h-[350px]">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={weeklyData}>

              <XAxis
                dataKey="day"
                stroke="#888"
              />

              <YAxis stroke="#888" />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="workouts"
                stroke="#22d3ee"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Recent Workouts */}

      <h2 className="text-4xl font-bold mb-8">
        Recent Workouts
      </h2>

      {workouts.length === 0 ? (

        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center">

          <h3 className="text-3xl font-bold mb-4">
            No Workouts Yet
          </h3>

          <p className="text-gray-400 mb-8">
            Start tracking your workouts
            to view analytics and progress.
          </p>

          <Link
            to="/add-workout"
            className="inline-block px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold hover:scale-105 transition-all duration-300"
          >
            Add Your First Workout
          </Link>

        </div>

      ) : (

        <div className="space-y-6">

          {workouts.map((workout) => (

            <div
              key={workout.id}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 flex items-center justify-between"
            >

              <div>

                <h3 className="text-2xl font-bold mb-2">
                  {workout.name}
                </h3>

                <p className="text-gray-400 mb-2">
                  {workout.category}
                </p>

                <div className="flex gap-6 text-sm text-gray-500">

                  <span>
                    ⏱ {workout.duration} mins
                  </span>

                  <span>
                    🔥 {workout.calories} cal
                  </span>

                  <span>
                    📅 {workout.date}
                  </span>

                </div>

              </div>

              <button
                onClick={() =>
                  deleteWorkout(workout.id)
                }
                className="px-5 py-3 rounded-2xl bg-red-500/20 border border-red-500/20 text-red-400 hover:bg-red-500/30 transition"
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      )}

      {/* AI Recommendation */}

      <div className="mt-12 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/20 rounded-3xl p-8">

        <h2 className="text-4xl font-bold mb-4">
          AI Recommendation
        </h2>

        <p className="text-gray-300 text-lg leading-relaxed mb-8">

          Based on your workout consistency and activity,
          the AI recommends increasing training intensity
          gradually while maintaining proper recovery.

        </p>

        <Link
          to="/ai-plans"
          className="inline-block px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold hover:scale-105 transition-all duration-300"
        >
          View Full AI Plan
        </Link>

      </div>

    </AppLayout>
  )
}

export default Dashboard