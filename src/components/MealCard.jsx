function MealCard({ meal }) {
  return (
    <article className="meal-card">
      <img
        className="meal-image"
        src={meal.image}
        alt={meal.name}
      />

      <div className="meal-content">
        <p className="meal-category">
          {meal.area} • {meal.category}
        </p>

        <h2>{meal.name}</h2>

        {meal.youtube && (
          <a
            className="recipe-link"
            href={meal.youtube}
            target="_blank"
            rel="noreferrer"
          >
            View Recipe
          </a>
        )}
      </div>
    </article>
  )
}

export default MealCard