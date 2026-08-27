# Task and Team Management

A full-stack Task & Team Management Platform built for the Full Stack Developer Intern technical assessment.

## Features

- User registration and login
- JWT authentication and protected routes
- bcrypt password hashing
- Remember Me
- Dashboard with task statistics
- Create, edit, delete and view task details
- Assign tasks to users
- Search by title
- Filter by status and priority
- Sort by due date
- Redux Toolkit state management
- Custom hooks
- React.memo, useMemo and useCallback
- Lazy loading and Suspense
- Frontend and backend validation
- Responsive Tailwind CSS UI
- Dark mode
- Pagination
- Task status chart
- Toast notifications
- Centralized API error handling

## Tech Stack

### Frontend
React, Vite, React Router, Axios, Redux Toolkit, Tailwind CSS, Recharts

### Backend
Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

## Project Structure

```text
client/
└── src/
    ├── components/
    ├── hooks/
    ├── pages/
    ├── services/
    ├── store/
    ├── utils/
    ├── App.jsx
    └── main.jsx

server/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
└── server.js
```

## Local Setup

### 1. Backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Start:

```bash
npm run dev
```

### 2. Frontend

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start:

```bash
npm run dev
```

## API Documentation

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/register` | Create account |
| POST | `/api/login` | Login and receive JWT |
| GET | `/api/tasks` | Retrieve tasks |
| GET | `/api/tasks/:id` | Retrieve one task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/users` | Retrieve assignable users |

All task endpoints require a valid Bearer JWT.

## Deployment

Frontend can be deployed to Vercel and backend to Render. MongoDB Atlas is used as the database.

Before deployment, set the production environment variables and update CORS configuration.

## Postman

A sample collection is included in `postman/Task-and-Team-Management.postman_collection.json`.
