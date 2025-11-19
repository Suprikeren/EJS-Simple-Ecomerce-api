// import Product from "../models/Product.js";
import prisma from "../config/prisma.js";
import fs from "fs"; // file system
import path from "path"; // path module
import { successResponse, errorResponse } from "../utils/response.js";

// helper:clean image url
const cleanImageUrl = (base, imagePath) => {
    return base.replace(/\/$/, "") + "/" + imagePath.replace(/^\/|\\/g, "");
}

export const index = async (req, res) => {
    try {
        const products = await prisma.product.findMany({
            include: {
                inventory: true
            }

        });
        const base = `${req.protocol}://${req.get("host")}`;
        const productsWithFullImageUrl = products.map((product) => ({
            ...product,
            image: product.image ? cleanImageUrl(base, product.image) : null,
        }));
        return successResponse(
            res,
            200,                                // <-- status
            "List produk berhasil diambil",     // <-- message
            productsWithFullImageUrl            // <-- data
        );


    } catch (error) {
        return errorResponse(res, 500, "Terjadi kesalahan pada server");
    }
}

export const showByInventoryId = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await prisma.product.findMany({
            where: { inventoryId: id },
        });
        // cek if exist
        if (!product || product.length === 0) {
            return errorResponse(res, 404, "Produk tidak ditemukan");
        }


        const base = `${req.protocol}://${req.get("host")}`;
        const productsWithFullImageUrl = product.map((product) => ({
            ...product,
            image: product.image ? cleanImageUrl(base, product.image) : null,
        }));
        return successResponse(
            res,
            200,
            "List produk berdasarkan inventory berhasil diambil",
            productsWithFullImageUrl
        );

    } catch (error) {
        return errorResponse(res, 500, "Terjadi kesalahan pada server");
    }
};

export const create = async (req, res) => {
    try {
        const { name, description, price, stock, inventoryId } = req.body;
        const image = req.file ? `/uploads/${req.file.filename}` : null;

        const product = await prisma.product.create({
            data: {
                name,
                price: parseFloat(price),
                stock: parseInt(stock),
                description,
                image,
                inventoryId
            }
        });

        const baseUrl = `${req.protocol}://${req.get("host")}`;
        // return successResponse(res, {
        //     ...product,
        //     image: product.image ? cleanImageUrl(base, baseUrl.image) : null,
        // }, "Produk berhasil dibuat");
        return successResponse(
            res,
            201,
            "Produk berhasil dibuat",
            {
                ...product,
                image: product.image ? cleanImageUrl(baseUrl, product.image) : null,
            }
        );

    } catch (error) {
        return errorResponse(res, 500, "gagal menambahkan data", error.message);
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, stock, inventoryId } = req.body;
        const image = req.file ? `/uploads/${req.file.filename}` : undefined;
        // cari produck lama
        const product = await prisma.product.findUnique({
            where: { id: id },
        });
        if (!product) {
            return errorResponse(res, 404, "Produk tidak ditemukan", null);
        }
        // hapus file lama jika ada gambar baru
        if (!image && product.image) {
            const oldImagePath = path.join(
                process.cwd(), //Ganti __dirname dengan process.cwd()
                "uploads",
                path.basename(product.image)
            );
            fs.unlink(oldImagePath, (err) => {
                if (err) {
                    console.warn("Gagal menghapus gambar lama:", oldImagePath, err);
                } else {
                    console.log("Gambar lama berhasil dihapus", oldImagePath);
                };
            });
        }

        const updateData = {
            name,
            price: parseFloat(price),
            stock: parseInt(stock),
            description,
            image,
            inventoryId
        }
        if (image) updateData.image = image;

        const updatedProduct = await prisma.product.update({
            where: { id: id },
            data: updateData
        });

        // url dinamis
        const baseUrl = `${req.protocol}://${req.get("host")}`;
        // return successResponse(res, {
        //     ...product,
        //     image: product.image ? cleanImageUrl(base, baseUrl.image) : null,
        // }, "Produk berhasil diupdate");

        return successResponse(
            res,
            200,
            "Produk berhasil diupdate",
            {
                ...updatedProduct,
                image: updatedProduct.image ? cleanImageUrl(baseUrl, updatedProduct.image) : null,
            }
        );


    } catch (error) {
        return errorResponse(res, 500, "gagal mengubah data");
    }
};

export const show = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await prisma.product.findUnique({
            where: { id: id },
        });
        // cek if exist
        if (!product) {
            return errorResponse(res, 404, "Produk tidak ditemukan");
        }


        const base = `${req.protocol}://${req.get("host")}`;
        const productsWithFullImageUrl =({
            ...product,
            image: product.image ? `(${base}, ${product.image})` : null,
        });
        // return successResponse(res, productsWithFullImageUrl, "List produk  berhasil diambil");
        return successResponse(
            res,
            200,
            "Produk berhasil diambil",
            // {
            //     ...product,
            //     image: product.image ? cleanImageUrl(base, product.image) : null,
            // }
            productsWithFullImageUrl
        );

    } catch (error) {
        return errorResponse(res, 500, "Terjadi kesalahan pada server");
    }
};

export const destroy = async (req, res) => {
    try {
        const { id } = req.params;
        // cari produck lama
        const product = await prisma.product.findUnique({
            where: { id: id },
        });
        if (!product) {
            return errorResponse(res, 404, "Produk tidak ditemukan", null);
        }
        // hapus file lama jika ada gambar baru
        if (product.image) {
            const oldImagePath = path.join(
                process.cwd(), //Ganti __dirname dengan process.cwd()
                "uploads",
                path.basename(product.image)
            );
            fs.unlink(oldImagePath, (err) => {
                if (err) {
                    console.warn("Gagal menghapus gambar lama:", oldImagePath, err);
                } else {
                    console.log("Gambar lama berhasil dihapus", oldImagePath);
                };
            });
        }


        const updatedProduct = await prisma.product.delete({
            where: { id: id },
        });

        return successResponse(
            res,
            200,
            "Produk berhasil dihapus",
            null
        );


    } catch (error) {
        return errorResponse(res, 500, "delete mengubah data");
    }
};