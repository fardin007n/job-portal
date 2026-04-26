# CareerStack

A full-stack job portal application where candidates can discover and apply for jobs, while recruiters can register companies, publish openings, and manage incoming applications from a dedicated dashboard.

## Live Demo

- Frontend: https://job-portal-client-three-sandy.vercel.app
- Backend API: https://job-portal-server-three-psi.vercel.app

## Overview

This project is built as a two-part application:

- `client/` contains the React + Vite frontend.
- `server/` contains the Express API and business logic.

The platform supports two main roles:

- Candidates can browse jobs, view job details, upload a resume, and track applications.
- Recruiters can register/login, create jobs, manage listings, and review applicants.

## Features

- Candidate authentication with Clerk
- Recruiter/company registration and login
- Public job listing and single job detail pages
- Job applications with duplicate-application protection
- Resume upload using Cloudinary
- Recruiter dashboard for posting and managing jobs
- Applicant review and application status updates
- Job visibility toggle for recruiters
- MongoDB-backed persistence
- Frontend and backend deployment on Vercel

## Tech Stack

### Frontend

- React
- Vite
- React Router
- Clerk
- Axios
- Tailwind CSS
- React Toastify
- Quill

### Backend

- Node.js
- Express
- MongoDB + Mongoose
- Clerk Express
- JWT
- Cloudinary
- Multer
- Sentry

## Project Structure

```text
job-portal/
|-- client/
|   |-- public/
|   |-- src/
|   |-- package.json
|   `-- vercel.json
|-- server/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- utils/
|   |-- package.json
|   `-- vercel.json
|-- .gitignore
`-- README.md
```

## Core Workflows

### Candidate Flow

- Sign in with Clerk
- Browse visible jobs
- Open a job detail page
- Apply for a role
- Upload or update resume
- Track submitted applications

### Recruiter Flow

- Register a company account
- Log in to the recruiter dashboard
- Create and publish job postings
- View all posted jobs
- Toggle job visibility
- Review applicants
- Update application status

## API Areas

The backend exposes APIs under:

- `/api/jobs`
- `/api/users`
- `/api/company`
- `/webhooks`

## Environment Variables

Create the required environment variables before running the project.

### Client

```env
VITE_CLERK_PUBLISHABLE_KEY=
VITE_BACKEND_URL=
```

### Server

```env
MONGODB_URI=
JWT_SECRET=
CLOUDINARY_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_SECRET_KEY=
CLERK_WEBHOOK_SECRET=
CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
PORT=5000
```

## Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/job-portal.git
cd job-portal
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 4. Configure Environment Variables

- Add a `client/.env` file
- Add a `server/.env` file
- Use the variable names listed above

### 5. Run the Backend

```bash
cd server
npm start
```

Backend runs on:

```text
http://localhost:5000
```

### 6. Run the Frontend

Open a second terminal:

```bash
cd client
npm run dev
```

Frontend runs on:

```text
http://127.0.0.1:5173
```

## Deployment

Both services are deployed separately on Vercel:

- Frontend: build and deploy the `client` app
- Backend: deploy the `server` app as a Node.js serverless function

For production, set the frontend environment variable:

```env
VITE_BACKEND_URL=https://job-portal-server-three-psi.vercel.app
```

## Notes

- Keep all secrets inside environment variables only.
- Do not commit `.env` files to GitHub.
- Use the frontend live URL in the GitHub repository About section.
- Keep the backend URL documented in the README for API reference.

## Future Improvements

- Add search and filter persistence in the URL
- Add pagination or infinite scroll for job listings
- Add automated tests for API routes and frontend flows
- Improve role-based authorization checks
- Add recruiter analytics and dashboard metrics

## Author

Built by Fardin Ahmad.
