# Job Application Tracker Backend (Node.js + Express + MongoDB)

This is a backend API for managing user authentication and job applications.  
Features include user login/register, protected routes, CRUD for job applications with search, filters, and pagination.

---

## Features

### Authentication
- Register new user  
- Login user  
- Logout user  
- Get currently logged-in user  
- JWT-based auth using httpOnly cookies  

### Job Applications
- Create job application  
- Get all applications (with filters + pagination)  
- Update application status  
- Delete application  

### Filters & Search
- Filter by status  
- Search by company name  
- Pagination: `page`, `limit`  
- Sorting  

---

## Folder Structure

```
src/
├── config/
│   └── db.js
├── controllers/
│   ├── user.controller.js
│   └── application.controller.js
├── middleware/
│   └── user.middleware.js
├── models/
│   ├── user.model.js
│   └── application.model.js
├── routes/
│   ├── user.route.js
│   └── application.routes.js
├── server.js
└── .env
```

---

## Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB + Mongoose**
- **JWT Authentication**
- **CORS**
- **cookie-parser**
- **dotenv**

---

## Environment Variables

Create a `.env` file in the root folder:

```
PORT=4000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

---

## Installation & Setup

### Install dependencies
```bash
npm install
```

### Start the server
```bash
npm run dev
```

Server runs on:
```
http://localhost:4000
```

---

## API Routes

### User Routes (`/api/user`)

| Method | Endpoint        | Description                   | Protected |
|--------|----------------|-------------------------------|-----------|
| GET    | `/`           | Get current user              | Yes       |
| POST   | `/login`      | Login user                    | No        |
| POST   | `/register`   | Register new user             | No        |
| POST   | `/logout`     | Logout user                   | Yes       |

---

### Job Application Routes (`/api/job-application`)

| Method | Endpoint         | Description                       | Protected |
|--------|------------------|-----------------------------------|-----------|
| GET    | `/`             | Get all job applications          | Yes       |
| POST   | `/`             | Create job application            | Yes       |
| PUT    | `/:id`          | Update job status                 | Yes       |
| DELETE | `/:id`          | Delete job application            | Yes       |

---

## Query Params (Filters + Pagination)

Example:
```
GET /api/job-application?status=applied&search=Google&page=2&limit=5
```

### Supported:
- `status=applied|interviewing|offer|rejected`
- `search=companyName`
- `page=1`
- `limit=10`
- `sortBy=createdAt`
- `order=asc|desc`

---

## Contributing

Feel free to submit issues or pull requests.

---

## License

This project is licensed under the **MIT License**.

---

## Support

If you found this helpful, consider giving a star 
