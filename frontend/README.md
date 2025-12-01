# Frontend — Job Application Tracker (Vite + React + Tailwind)

This README provides instructions to run, develop, and build the frontend for the Job Application Tracker. It assumes a running backend at `http://localhost:4000/api`.

---

## Project Overview
A React frontend built with:
- **Vite**
- **Tailwind CSS**
- **React Router**
- **Axios**

Features:
- Signup / Login with secure cookies
- Protected Dashboard
- Job Application CRUD (create, list, update status, delete)
- Search, filter, pagination
- Reusable components (Input, Button, Modal, Pagination, etc.)

---

## Tech Stack
- React (Vite)
- React Router DOM
- Tailwind CSS
- Axios
- Context API for authentication

---

## Installation & Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```

Open the app at:

```
http://localhost:5173
```

---

## Folder Structure

```
src/
  api/
    authApi.js
    jobApi.js
  components/
    Input.jsx
    Button.jsx
    FilterBar.jsx
    ApplicationItem.jsx
    Pagination.jsx
    CreateApplicationModal.jsx
    ProtectedRoute.jsx
  context/
    AuthContext.jsx
  pages/
    Login.jsx
    Signup.jsx
    Dashboard.jsx
  App.jsx
  main.jsx
  index.css
```

---

## Authentication Flow
- User logs in → backend sets httpOnly cookie
- `AuthContext` loads user via `/api/user`
- `ProtectedRoute` prevents unauthenticated access
- Logout clears cookie and redirects

---

## API Endpoints Used

### Auth
```
POST   /api/user/register
POST   /api/user/login
POST   /api/user/logout
GET    /api/user
```

### Job Applications
```
GET    /api/job-application
POST   /api/job-application
PUT    /api/job-application/:id
DELETE /api/job-application/:id
```

Supports:
- `status`
- `search`
- `page`
- `limit`

---

## Core Components

- **AuthContext** — manages login state
- **ProtectedRoute** — restricts dashboard access
- **Dashboard** — lists all applications
- **FilterBar** — handles search, filter, create button
- **CreateApplicationModal** — add new application
- **ApplicationItem** — update status & delete
- **Pagination** — next/prev navigation

---

## Build for Production
```bash
npm run build
npm run preview
```

---

## Troubleshooting

### Cookie not set?
- Ensure backend CORS allows `credentials: true`
- Ensure `sameSite` + `secure` flags match environment

### Login successful but redirects fail?
- Ensure `<BrowserRouter>` wraps the app
- Ensure `navigate()` is called after setting user

### 500 errors?
- Check backend logs + Network tab response

---

## Contributing
- Keep components small and clean
- Maintain consistent response shapes (`success: true, data: {}`)

---

## License
MIT License
