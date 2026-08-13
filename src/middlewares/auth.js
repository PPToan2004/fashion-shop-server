const jwt = require("jsonwebtoken")
module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization
    console.log('authHeader:',authHeader)
    if (!authHeader) {
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    const token = authHeader.split(" ")[1]

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )
        req.user = decoded
        next()
    } catch (error) {
        if(error.name === 'TokenExpiredError'){
            return res.status(401).json({
                message:"Token expired"
            })
        }
        res.status(401).json({
            message: "Invalid token"
        })
    }
}