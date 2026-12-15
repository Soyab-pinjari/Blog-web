const cors = require("cors");
require("dotenv").config();

const express = require("express");
const connection = require("./Config/db");
const app = express();
const path = require("path");

const blogRoute = require("./Routes/blogRoute");
const userRoutes = require("./Routes/userRoute");
const categoryRoutes = require("./Routes/categoryRoutes");

const allowedOrigins = [
    "https://blog-website-blue-three-59.vercel.app",
    "http://localhost:5173",
    process.env.CLIENT_URL,
].filter(Boolean).map((o) => o.replace(/\/$/, ""));

app.use(
    cors({
        origin: (origin, callback) => {
            // allow tools like Postman (no origin) and whitelisted sites
            if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
            return callback(new Error("Not allowed by CORS: " + origin));
        },
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

connection();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Default images
app.use(express.static(path.join(__dirname, "Public")));

// Uploaded images
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);
app.use("/user", userRoutes);
app.use("/api/category", categoryRoutes);
app.use("/blog", blogRoute);


app.get("/", (req, res) => {
    res.send("Backend is running successfully");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
//  "username":"admin",
//     "email":"admin@gmail.com",
//     "password":"admin123"