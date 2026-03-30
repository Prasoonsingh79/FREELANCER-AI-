# Smart Finance Tracker + AI Insights Dashboard

A full-stack project built with Django REST Framework (Backend) and React + Vite (Frontend).

## Features
- User Authentication (JWT based).
- Add, update, view expenses.
- Categorize expenses (Food, Bills, Travel, etc.).
- AI Insights reporting overspending based on category logic and totals.
- Recharts implementation for pie chart visualizations.

## Backend Setup (Django + PostgreSQL)
1. Navigate to the `backend/` folder.
2. Initialize and activate a python `.venv` if preferred.
3. Install dependencies: `pip install -r requirements.txt`
4. Create a Postgres database and update the `backend/.env` file.
5. Apply migrations: `python manage.py makemigrations` and `python manage.py migrate`
6. Start the server: `python manage.py runserver`

## Frontend Setup (React/Vite + TailwindCSS)
1. Navigate to the `frontend/` folder.
2. Install Node dependencies: `npm install`
3. Run dev server: `npm run dev`

Visit the frontend server (usually `http://localhost:5173/`) and it will automatically talk to your Django backend over `http://localhost:8000/api`.
