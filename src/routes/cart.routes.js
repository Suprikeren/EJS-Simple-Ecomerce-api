import express from "express"; 
import {addtocard,getAllcart} from "../controllers/cart.controller.js";   
import { verifyToken } from "../middlewares/verifyToken.js";

const router = express.Router();


router.use(verifyToken);

router.get("/", getAllcart);
router.post("/", addtocard);


export default router;
