# Personal Task Manager (MERN Stack)

This is a full-stack Personal Task Manager web application developed using the **MERN** stack — **MongoDB**, **Express.js**, **React.js**, and **Node.js**. It enables users to register, log in securely, and manage their daily tasks efficiently with full CRUD functionality.





## Features

- User registration and secure login with JWT authentication.
- Add, update, delete, and view tasks.
- Manage task status (`pending`, `in-progress`, `completed`).
- Responsive frontend built with React.
- Backend API built with Express and MongoDB.
- Protected routes with authentication middleware.
- User-specific data isolation — users see only their own tasks.

---

## Technology Stack

- **Frontend:** React, Axios, React Router DOM, Tailwind CSS
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JSON Web Token (JWT), bcrypt.js
- **Tools:** VS Code, Git, npm, Heroku (deployment)

---

## Project Structure

mern-task-manager/
│
├── client/              # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── App.js
│       └── index.js
│
├── server/              # Node.js/Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └──  server.js
│   
│
├── .env                 # Environment variables
├── package.json         # Project metadata and scripts
└── README.md            # Documentation
---
## Usage

- Register a new account or log in with existing credentials.
- Create new tasks using the "New Task" form.
- Edit or delete existing tasks.
- Logout to end your session.

---
Run Application
---
Backend:

cd server
npm run dev
Frontend:

cd client
npm start

---
📌 API Endpoints
Auth
POST /api/users/register → Register a new user
POST /api/users/login → Login & get JWT token
Tasks (Protected with JWT)
GET /api/tasks → Get all tasks for logged-in user
POST /api/tasks → Create a new task
PUT /api/tasks/:id → Update a task
DELETE /api/tasks/:id → Delete a task

---

🖼️ Frontend Pages
Register / Login Page
Dashboard (Task list)
Add / Edit Task Form
