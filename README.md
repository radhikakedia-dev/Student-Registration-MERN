# Student Registration Management System

A full-stack web application built using the MERN stack to manage student records efficiently. It provides a simple web interface to register new students, retrieve existing student information, update student details, and delete records. The project demonstrates REST API development, database integration, and complete CRUD functionality.

## Features

- **Register Student:** Add new students with their personal and contact information.
- **View Student:** Retrieve student details using a Student ID.
- **Update Student:** Search for an existing student and modify their information.
- **Delete Student:** Remove student records with confirmation.
- **Form Validation:** Validate student details before saving.
- **Duplicate Prevention:** Prevent duplicate email addresses and phone numbers.
- **Error Handling:** Display meaningful error messages for invalid requests and duplicate records.

## Tech Stack

**Frontend**
- React.js – Building the user interface
- CSS – Styling and layout

**Backend**
- Node.js – Server-side runtime
- Express.js – Building REST APIs

**Database**
- MongoDB Atlas – Storing student records
- Mongoose – Managing database operations and schema validation

**API Testing**
- Postman – Testing REST API endpoints

## Project Structure

```text
Student-Registration-MERN/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header/
│   │   │   ├── Sidebar/
│   │   │   ├── Footer/
│   │   │   └── StudentForm.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── CreateStudent/
│   │   │   ├── ReadStudent/
│   │   │   ├── UpdateStudent/
│   │   │   └── DeleteStudent/
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── models/
│   │   └── Student.js
│   │
│   ├── routes/
│   │   └── studentRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Student Information
Each student record contains the following fields:

| Field | Description |
|---|---|
| Student ID | Unique MongoDB document ID |
| Student Name | Full name of the student |
| Student Address | Student's address |
| Student Age | Student's age |
| Email | Unique email address |
| Phone | Unique 10-digit phone number |

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Register a new student |
| GET | `/api/students/:id` | Retrieve student by ID |
| PATCH | `/api/students/:id` | Update student details |
| DELETE | `/api/students/:id` | Delete student by ID |


## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/radhikakedia-dev/Student-Registration-MERN.git
```

```bash
cd Student-Registration-MERN
```

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
```

Start the backend server:

```bash
npm run dev
```

The backend will run at:
`http://localhost:5000`


### 3. Set Up the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Database

MongoDB Atlas is used to store student records. Mongoose provides schema-based validation and database operations.

## Screenshots

### Home Page
![Home Page](screenshots/01-Home.png)

### Create Student
![Create Student](screenshots/02-Create-Student.png)

### Read Student
![Read Student](screenshots/03-Read-Student.png)

### Update Student
![Update Student](screenshots/04-Update-Student.png)

### Delete Student
![Delete Student](screenshots/05-Delete-Student.png)