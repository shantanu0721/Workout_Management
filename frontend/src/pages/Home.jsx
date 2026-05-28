import Navbar from "../components/Navbar"

function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">

      <Navbar />

      {/* Hero Section */}

      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">

        <h1 className="text-6xl md:text-8xl font-bold leading-tight bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-8">

          AI-Based
          <br />
          Workout Tracker

        </h1>

        <p className="text-gray-400 text-lg md:text-2xl max-w-3xl leading-relaxed mb-10">

          Track workouts, analyze fitness progress,
          calculate BMI, monitor calories,
          and receive personalized AI-powered
          fitness recommendations.

        </p>

      </section>

      {/* Features */}

      <section className="px-6 md:px-20 pb-24">

        <h2 className="text-5xl font-bold text-center mb-16">
          Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300">

            <h3 className="text-3xl font-bold mb-4 text-cyan-400">
              Smart Analytics
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Track workout consistency, calories burned,
              and visualize progress through interactive charts.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300">

            <h3 className="text-3xl font-bold mb-4 text-purple-400">
              AI Recommendations
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Receive personalized workout plans
              and fitness suggestions based on your body metrics.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300">

            <h3 className="text-3xl font-bold mb-4 text-pink-400">
              Workout Tracking
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Add, manage, and analyze workouts
              with persistent user-specific storage.
            </p>

          </div>

        </div>

      </section>

      {/* Footer */}

      <footer className="border-t border-white/10 py-8 px-6 text-center text-gray-500">

        <p className="mb-2">
          AI-Based Workout Tracker
        </p>

        <p className="text-sm">
          Built using React, Tailwind CSS, Context API,
          Recharts, and Local Storage
        </p>

      </footer>

    </div>
  )
}

export default Home