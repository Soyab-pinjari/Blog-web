Blogy – MERN Stack Blog Website

A modern, responsive full-stack blogging platform where users can create, publish, explore, and interact with blogs. Built using the MERN Stack with a clean and user-friendly interface.

Tech Stack

Frontend

- React.js (Vite)
- Tailwind CSS
- Redux Toolkit
- React Router DOM
- Axios
- TipTap Rich Text Editor

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Cloudinary

Features

- User Registration and Login
- JWT-based Authentication
- Create, Read, Update and Delete Blogs
- Rich Text Blog Editor
- Blog Cover Image Upload
- Blog Categories
- Search Blogs
- Like and Unlike Blogs
- User Profiles
- Responsive Design
- Protected Routes

Project Structure

Blogy/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── redux/
│       ├── services/
│       └── utils/
│
└── server/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    └── server.js

Installation and Setup

1. Clone Repository

git clone https://github.com/Soyab-pinjari/Blog-web.git

2. Setup Backend

cd Blog-web
cd server
npm start

Create a ".env" file:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

Start backend:

npm run dev

3. Setup Frontend

cd ../client
npm install

Create a ".env" file:

VITE_API_URL=http://localhost:5000

Start frontend:

npm run dev

Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Image Storage: Cloudinary

Author

Soyeb Pinjari

- GitHub: https://github.com/Soyab-pinjari

---

If you like this project, don't forget to give it a star!
