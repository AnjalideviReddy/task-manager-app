# Task Manager App

## Overview

A full-stack Task Manager application that allows users to register, login, and manage tasks across different stages: Todo, In Progress, and Done.

## Features

* User Registration
* User Login with JWT Authentication
* Create Tasks
* View Tasks
* Update Tasks
* Delete Tasks
* Task Status Management (Todo, In Progress, Done)
* Responsive User Interface
* Protected Routes

## Tech Stack

### Frontend

* React.js
* Axios
* React Router DOM
* CSS

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs

### Database

* MongoDB Atlas
* Mongoose

## Project Structure

taskmanager/
├── frontend/
├── backend/
└── README.md

## Installation

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm start
```

## Environment Variables

Create a .env file inside backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=taskmanagersecret
```

## Assumptions

* Each user manages only their own tasks.
* JWT token is stored in localStorage.
* Internet connection is available for MongoDB Atlas access.
* User must be authenticated before accessing tasks.

## Tradeoffs

* Basic Kanban-style interface implemented for simplicity.
* LocalStorage used for token storage instead of HttpOnly cookies.
* Minimal UI framework used to keep the application lightweight.

## Technical Decisions

* React chosen for fast and component-based frontend development.
* Express.js used for lightweight backend API development.
* MongoDB Atlas selected for cloud database hosting.
* JWT used for stateless authentication.
* Axios used for API communication.

## Future Enhancements

* Drag and Drop Task Movement
* Task Search and Filters
* Dark Mode
* User Profile Management
* Real-time Updates

## Deployment Links

Frontend:
(Add your deployed frontend link here)

Backend:
(Add your deployed backend link here)

## Author

Anjali Devi Reddy
