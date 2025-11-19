import express from "express"; 
import {resgister, login, logout} from "../controllers/auth.controller.js";    
const router = express.Router();

router.post("/register", resgister);
router.post("/login", login);
router.post("/logout", logout);

export default router;
