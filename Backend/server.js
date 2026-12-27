import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";import mongoose from "mongoose"
import connectionDb from "./config/db.js";
import router from "./routers/authroutes.js";
import cors from "cors";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";

//.env file ki values ko process.env mein load karta hai.
dotenv.config();

//Express application create karta hai.
const app = express();

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// MongoDB sanitize middleware
app.use(mongoSanitize(
  {replaceWith: "_"}
));

//Incoming JSON request body ko parse karta hai taake req.body mein data mil sake.
app.use(express.json());

// Request cookies ko parse karta hai taake req.cookies se access kar sako.
app.use(cookieParser());


// Authentication routes ko /api/auth baseURL ke saath connect karta hai.
app.use("/api/auth", router);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectionDb();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

console.log("Database Name:", mongoose.connection.name);
startServer();