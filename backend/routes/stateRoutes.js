import express from 'express';
import { login, profile, register } from '../controller/stateController.js';
import { authUser } from '../middleware/Auth.js';

const router=express.Router();
router.post("/register",register);
router.post("/login",login)
router.get("/get",authUser,profile)
export default router;