import jwt from 'jsonwebtoken'

const AuthMiddleware = async (req,res,next) => {
    try {
        const token = req.cookies.Accesstoken || req.header("Authorization").replace("Bearer ", "")
        if(!token) throw new Error("Unauthorized access ! No token provided")
        const decode = jwt.verify(token, process.env.JWT_ACCESSTOKEN_SECRET)
        req.user = decode
        next()
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

export default AuthMiddleware;