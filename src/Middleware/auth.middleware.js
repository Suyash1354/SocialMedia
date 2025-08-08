    const userModel = require("../Model/userModel");
    const jwt = require("jsonwebtoken")


    async function authmiddleware (req, res, next ) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
        message: "Unauthorized access. Login first.",
        });
    }

    try {
        const validToken = jwt.verify(token, process.env.JWTSecretKey);

        const user = await userModel.findById(validToken.id);


        if (!user) {
        return res.status(404).json({
            message: "User not found.",
        });
        }

        req.user = user
        
        next()
    
    } catch (error) {
        console.error("JWT error:", error.message);
        return res.status(401).json({
        message: "Invalid token. Try logging in again.",
        });
    }
    }

    module.exports = authmiddleware