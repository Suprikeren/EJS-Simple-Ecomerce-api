export const successResponse = (res, status = 200, message = "Success", data = null) => {
    return res.status(status).json({
        success: true,
        message,
        data,
    });
};

export const errorResponse = (res, status = 400, message = "Error", data = null) => {
    return res.status(status).json({
        success: false,
        message,
        data,
    });
};
