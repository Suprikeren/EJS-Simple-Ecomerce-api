import express from "express"; 
import { upload } from "../middlewares/upload.js";
import {index, create, update,show,destroy, showByInventoryId} from "../controllers/product.controller.js";   
import { verifyToken } from "../middlewares/verifyToken.js";

const router = express.Router();



router.get("/", index);
router.post("/",verifyToken,upload.single("image"), create);
router.put("/:id",verifyToken,upload.single("image"), update);
router.get("/:id", show);
router.get("/inventories/:id", showByInventoryId);
router.delete("/:id",verifyToken, destroy);

export default router;
