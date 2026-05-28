import {
  createContext,
  useEffect,
  useState
} from "react"

export const WorkoutContext = createContext()

function WorkoutProvider({ children }) {

  const [workouts, setWorkouts] = useState([])

  const loggedInUser =
    JSON.parse(localStorage.getItem("loggedInUser"))

  const workoutKey =
    loggedInUser
      ? `workouts_${loggedInUser.email}`
      : "workouts_guest"

  /* Load User Workouts */

  useEffect(() => {

    const savedWorkouts =
      JSON.parse(localStorage.getItem(workoutKey))

    if (savedWorkouts) {
      setWorkouts(savedWorkouts)
    }
    else {
      setWorkouts([])
    }

  }, [workoutKey])

  /* Save Workouts */

  useEffect(() => {

    localStorage.setItem(
      workoutKey,
      JSON.stringify(workouts)
    )

  }, [workouts, workoutKey])

  /* Add Workout */

  const addWorkout = (workout) => {

    const newWorkout = {
      id: Date.now(),
      ...workout
    }

    setWorkouts((prev) => [
      newWorkout,
      ...prev
    ])
  }

  /* Delete Workout */

  const deleteWorkout = (id) => {

    const updatedWorkouts =
      workouts.filter(
        (workout) => workout.id !== id
      )

    setWorkouts(updatedWorkouts)
  }

  return (
    <WorkoutContext.Provider
      value={{
        workouts,
        addWorkout,
        deleteWorkout
      }}
    >
      {children}
    </WorkoutContext.Provider>
  )
}

export default WorkoutProvider