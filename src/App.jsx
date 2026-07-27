import { useEffect, useState } from "react"
import { FaSyncAlt } from "react-icons/fa"
import "./App.css"
import MealCard from "./components/MealCard"

function App() {
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const API_URL = import.meta.env.VITE_API_URL

  async function fetchMeals() {
    try {
      setLoading(true)
      setError("")

      const response = await fetch(`${API_URL}/meals`)

      if (!response.ok) {
        throw new Error("Unable to load dinner ideas.")
      }

      const data = await response.json()
      setMeals(data)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMeals()
  }, [])

  return (
    <main className="app">
      <header className="hero">
        <p className="eyebrow">Dinner Inspiration</p>

        <h1>What should we make tonight?</h1>

        <p className="subtitle">
          Browse 10 random dinner ideas and refresh whenever you need new
          inspiration.
        </p>

        <button
          className="refresh-button"
          type="button"
          onClick={fetchMeals}
          disabled={loading}
        >
          <FaSyncAlt />
          {loading ? "Loading..." : "Generate New Ideas"}
        </button>
      </header>

      <section className="meals-grid">
        {loading && <p>Loading dinner ideas...</p>}

        {error && <p>{error}</p>}

        {!loading &&
        !error &&
        meals.map((meal) => (
       <MealCard key={meal.id} meal={meal} />
    ))}
      </section>
    </main>
  )
}

export default App