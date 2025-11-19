import prisma from "../config/prisma.js";
import { successResponse, errorResponse } from "../utils/response.js";

export const index = async (req, res) => {
    const inventories = await prisma.inventory.findMany();
    return successResponse(res, 200, "List inventories", inventories);
}

export const create = async (req, res) => {
    const { name, description } = req.body;

    if (!name || !description) {
        return errorResponse(res, 401, "Name and Description are required", null);
    }
    const inventory = await prisma.inventory.create({
        data: { name, description }
    });
    return successResponse(res, 200, "create Inventory succesfuly", inventory);

}

export const update = async (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!name || !description) {
        return errorResponse(res, 401, "Name and Description are required", null);
    }
    const inventory = await prisma.inventory.update({
        where: { id: id },
        data: { name, description },
    });
    // 

    // 
    return successResponse(res, 200, "Update Inventory succesfuly", inventory);
}

export const show = async (req, res) => {
    const { id } = req.params;
    const inventory = await prisma.inventory.findUnique({
        where: { id },
    });
    if (!inventory) {
        return errorResponse(res, 404, "Inventory not found", null);
    } else {
        return successResponse(res, 200, "Show Inventory", inventory);
    }
}

export const destroy = async (req, res) => {
    const { id } = req.params;

    const inventory = await prisma.inventory.delete({
        where: {
            id: id,
        },
    })
    return successResponse(res, 200, "Delete Inventory succesfuly", inventory);
}