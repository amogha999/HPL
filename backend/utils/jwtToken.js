export const generateToken = async (user, message, statusCode, res) => {
    const token = await user.generateJSONWebToken();
    const cookieName = user.role === "Admin" ? "adminToken" : user.role === "Captain" ? "captainToken" : "userToken";
    res.status(statusCode).cookie(cookieName, token, {
        expires: new Date(Date.now() + process.env.COOKIE_EXPIRES * 24 * 60 * 60 * 1000)
    }).json({
        success: true,
        message,
        user,
        token,
    });
}