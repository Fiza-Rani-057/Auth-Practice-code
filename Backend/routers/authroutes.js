import express from "express";
import { register,login,logout,getProfile } from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";
const router = express.Router();
// Register
router.post("/register", register);
// Login
router.post("/login", login);
// Logout
router.post("/logout", logout);
// Get Profile
router.get("/me", authMiddleware, getProfile);
export default router;