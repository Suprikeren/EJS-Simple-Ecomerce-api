import express from "express"; 
import {index, create, update,show,destroy} from "../controllers/inventory.controller.js";   
import { verifyToken } from "../middlewares/verifyToken.js";

const router = express.Router();


router.use(verifyToken);

router.get("/", index);
router.post("/", create);
router.put("/:id", update);
router.get("/:id", show);
router.delete("/:id", destroy);

export default router;
