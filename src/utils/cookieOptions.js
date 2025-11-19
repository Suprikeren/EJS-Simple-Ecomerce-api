const cookieOptions = (req)  => {
    const idProduction = process.env.NODE_ENV === 'production';

    return {
        httpOnly: true,
        secure: idProduction && req.hostname !== 'localhost', //cookie hanya dikirim melalui HTTPS di production
        sameSite: "Strict",
        path: '/',
        maxAge: 1000 * 60 * 60 * 24 , // 1 hari 
    }
}

export default cookieOptions;