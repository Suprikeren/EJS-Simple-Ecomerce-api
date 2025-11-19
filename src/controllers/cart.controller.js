import prisma from "../config/prisma.js";
import { successResponse, errorResponse } from "../utils/response.js";

export const addtocard = async (req, res) => {

    const { productId, quantity } = req.body;

    // cek product exist
    const product = await prisma.product.findUnique({
        where: { id: productId },
    });
    if (!product) {
        return errorResponse(res, 404, "Product not found");
    }

    // cek quantity harus lebih dari 0
    // if (quantity <= 0) {
    //     return errorResponse(res, 400, "Quantity must be greater than 0");
    // }

    const total = product.price * quantity;

    try {
        const cart = await prisma.cart.create({
            data: {
                productId,
                quantity,
                total,
                userId: req.user.id,
            }
        });

        return successResponse(res, 200, "Add to cart successfuly", cart);
    } catch (error) {
        return errorResponse(res, 500, "Internal server error", error.message);
    }

};

export const getAllcart = async (req, res) => {
    const cartItems = await prisma.cart.findMany({
        where: { userId: req.user.userId },
        include: { product: true },
    });

    return successResponse(res, 200, "List cart items", cartItems);
};