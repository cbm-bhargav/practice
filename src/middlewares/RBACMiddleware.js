const RBACMiddleware = (...allowedRoles) => {
    return (req,res,next) => {
        try {
            const userRole = req.user.role
            if(!allowedRoles.includes(userRole)) throw new Error("Unauthorized access ! Permission denied")
            next()
        }catch(error){
            res.status(500).json({message: error.message})
        }
    }  
}

export default RBACMiddleware;