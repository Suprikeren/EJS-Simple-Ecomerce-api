import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
// agar image bisa diakses public

import path from "path";
import { fileURLToPath } from "url";

// 

import authRoutes from "./routes/auth.routes.js";
import inventoryRoutes from "./routes/inventory.routes.js";
import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import invoiceRoutes from "./routes/invoice.routes.js";
import statistikRoutes from "./routes/statistik.routes.js";

// setup __dirname di ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// load .env
dotenv.config

const app = express();

const PORT = process.env.PORT || 3000;

// middleware
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(cors());

// statistic file (upload gambar)
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
// 
// Routes
app.use("/api/auth", authRoutes);
app.use("/api/inventories", inventoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/carts", cartRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/statistik", statistikRoutes);      

app.listen(PORT, () => {
    console.log(`aplikasi berjalan di http:localhost:${PORT}`);
});