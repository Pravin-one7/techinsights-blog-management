
# TechInsights – Blog Management Application

TechInsights is a full-stack blog management application that allows users to explore technology articles and administrators to create, manage, edit, and delete blog posts.

## Features

- Responsive homepage
- Display published blog posts
- Individual blog details page
- Create, edit, and delete blog posts
- Upload blog images
- Image validation
- Publish date management
- Admin dashboard with blog statistics
- MySQL database integration

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MySQL2
- Multer
- dotenv
- CORS

### Database
- MySQL

## Project Structure

```text
blog-management/
│
├── backend/
│   ├── uploads/
│   ├── .env.example
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd blog-management
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and configure your MySQL credentials.

### 3. Database Setup

Create the database:

```sql
CREATE DATABASE blog_management;
USE blog_management;
```

Create the blogs table:

```sql
CREATE TABLE blogs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    image VARCHAR(255),
    publish_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Start Backend

```bash
node server.js
```

Backend runs at:

http://localhost:3000

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/blogs | Get all blogs |
| POST | /api/blogs | Create a blog |
| PUT | /api/blogs/:id | Update a blog |
| DELETE | /api/blogs/:id | Delete a blog |

## Application Pages

- Home: `/`
- Admin Dashboard: `/admin`
- Blog Details: `/blog/:id`

## Environment Variables

Configure the following variables in `backend/.env`:

- DB_HOST
- DB_USER
- DB_PASSWORD
- DB_NAME
- DB_PORT

## Author

Developed as a Web Developer Internship project.
