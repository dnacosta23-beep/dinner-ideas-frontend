# Dinner Ideas Frontend

Dinner Ideas is a small React application for people who need inspiration for dinner.

When the page loads, the app displays 10 random dinner recipes. The user can click the **Generate New Ideas** button to load a new set of meals.

Each meal card displays:

- A meal image
- The meal name
- The cuisine
- The category
- A link to view the recipe

## How It Works

The React frontend sends a request to the deployed Flask backend.

The Flask backend retrieves random recipes from TheMealDB API, filters the results, and sends 10 dinner ideas back to React for display.

## Technologies

- React
- Vite
- JavaScript
- CSS
- React Icons

## Hosted Frontend

Frontend:
https://d1d95i88bjijs4.cloudfront.net

Backend:
https://dinner-ideas-backend.onrender.com