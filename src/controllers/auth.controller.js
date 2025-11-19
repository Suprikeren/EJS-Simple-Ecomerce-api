import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"; 
import {successResponse, errorResponse} from "../utils/response.js";
import cookieOptions from "../utils/cookieOptions.js";

// register
export const resgister = async (req, res) => {
    try {
        const {name, email, password} = req.body;
        // cek email sudah terdaftar
        const emailExists = await prisma.user.findUnique({ where: { email } });
        if (emailExists) return errorResponse(res, 400, "email sudah terdaftar", null);
        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        // simpan user ke database
        const user = await prisma.user.create({
            data: { name, email, password: hashedPassword }
        });
        return successResponse(res, 201, "user berhasil didaftarkan", {id: user.id, name: user.name, email: user.email});
    } catch (error) {
        return errorResponse(res, 500, "gagal mendaftarkan user", error.message);
    }   
}

//login
export const login = async (req, res) => {
    try {
        const {email, password} = req.body;
        // cari data user berdasarkan email
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return errorResponse(res, 404, "user tidak ditemukan", null);
        // cek password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return errorResponse(res, 401, "password salah");
        // buat token jwt
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' }); //expiret token nya sehari
        // simpan token di cookie
        res.cookie('token', token, cookieOptions);
        // kirim response
        return successResponse(res, 200, "login berhasil", { 
            userId: user.id,
            token:token,
            email: user.email
         });
    } catch (error) {
        return errorResponse(res, 500, "gagal login", error.message);
    }
};
//logout
export const logout = (req, res) => {
    
    res.clearCookie('token', {
        ...cookieOptions(req),
        maxAge: undefined,
    });
    return successResponse(res, 200, "logout berhasil");
}