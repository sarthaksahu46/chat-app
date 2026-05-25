import express from "express"
import signup, { login } from "../controllers/auth.controller.js";//curly braces for non-default exports!!!

const router = express.Router();

// Sign up
router.post('/signup', signup);
router.post('/login', login);

export default router; 