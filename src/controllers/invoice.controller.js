import prisma from "../config/prisma.js";
import { successResponse, errorResponse } from "../utils/response.js";

// export const Checkout = async (req, res) => {
//     const {name, email, phone, date} =  req.body;

//     // get cart current user logged in

//     const carts = await prisma.cart.findMany({
//         where: { userId: req.user.id },
//         include: { product: true },
//     });

//     if (carts.length === 0) {
//         return errorResponse(res, 400, "Cart is empty", null);
//     }

//     const items = carts.map(c => `${c.product.name} x ${c.quantity}`).join(", ");
//     const total = carts.reduce((sum, item) => sum + item.total, 0);

//     const invoice = await prisma.invoice.create({
//         data: {
//             email,
//             name,
//             phone,
//             date: new Date(date),
//             items,
//             total,
//             userEmail: req.user.email,
//         }
//     });

//     // hapus cart setelah checkout milik user yang sama

//     await prisma.cart.deleteMany({
//         where: { userId: req.user.id },
//     });

//     return successResponse(res, 200, "Checkout successfuly", invoice);

// }

export const Checkout = async (req, res) => {
    const { name, email, phone, date } = req.body;

    // ambil cart user
    const carts = await prisma.cart.findMany({
        where: { userId: req.user.id },
        include: { product: true },
    });

    if (carts.length === 0) {
        return errorResponse(res, 400, "Cart is empty", null);
    }

    try {
        const result = await prisma.$transaction(async (tx) => {

            // 1. Cek stok tiap item cart
            for (const item of carts) {
                if (item.product.stock < item.quantity) {
                    throw new Error(`Stock for ${item.product.name} is not enough`);
                }
            }

            // 2. Update stok produk
            for (const item of carts) {
                await tx.product.update({
                    where: { id: item.productId },
                    data: {
                        stock: {
                            decrement: item.quantity
                        }
                    }
                });
            }

            // 3. Buat invoice
            const invoice = await tx.invoice.create({
                data: {
                    email,
                    name,
                    phone,
                    date: new Date(date),
                    items: carts.map(c => `${c.product.name} x ${c.quantity}`).join(", "),
                    total: carts.reduce((sum, item) => sum + item.total, 0),
                    userEmail: req.user.email,
                }
            });

            // 4. Hapus cart
            await tx.cart.deleteMany({
                where: { userId: req.user.id },
            });

            return invoice;
        });

        return successResponse(res, 200, "Checkout successfully", result);

    } catch (error) {
        return errorResponse(res, 500, "Checkout failed", error.message);
    }
};


export const getAllinvoice = async (req, res) => {
    try {
        const invoices = await prisma.invoice.findMany();
        return successResponse(res, 200, "List invoices", invoices);
    } catch (error) {
        return errorResponse(res, 500, "Internal server error", error.message);
    }
}

export const getInvoicebyId = async (req, res) => {
    try {
        const invoice = await prisma.invoice.findUnique({
            where: { id: req.params.id },
        });

        if (!invoice) {
            return errorResponse(res, 404, "Invoice not found", null);
        }
        return successResponse(res, 200, "Invoice details", invoice);
    } catch (error) {
        return errorResponse(res, 500, "Internal server error", error.message);
    }
}

export const getInvoicebyuseremail = async (req, res) => {
    try {
        const invoices = await prisma.invoice.findMany({
            where: { email: req.params.email },
        });

        return successResponse(res, 200, "List invoices by user email", invoices);
    } catch (error) {
        return errorResponse(res, 500, "Internal server error", error.message);
    }
}