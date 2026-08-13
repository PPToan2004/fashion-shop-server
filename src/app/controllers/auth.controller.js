const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("../models/user.model")
const register = async (req, res) => {
    try {
        const { email, password, firstName, lastName } = req.body
        const exists = await User.findOne({ email })
        if(exists){
            return res.status(400).json({
                message : "Email already exits"
            })
        }
        const hashedPassword = await bcrypt.hash(password,10)
        const user = await User.create({
            email,
            firstName,
            lastName,
            password: hashedPassword
        })
        res.status(201).json(user)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

const login = async (req, res) => {
    try {
        const {email,password} = req.body
        const user = await User.findOne({email})
        if(!user){
            res.status(401).json({
                message : "Invalid credentials"
            })
        }

        const match = await bcrypt.compare(
            password,
            user.password
        )

        if(!match){
            return res.status(401).json({
                message : "Invalid credentials"
            })
        }

        const token = jwt.sign(
            {
                id : user._id,
                role : user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"7d"
            }
        )
        console.log(token)
        res.json({
            token,
            user:{
                id:user._id,
                email: user.email,
                role:user.role,
                firstName : user.firstName,
                lastName : user.lastName,
            }
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

const get = async(req,res) => {
    const user = await User.findById(req.user.id)
    res.json({
        firstName : user.firstName,
        lastName : user.lastName,
        email : user.email,
    })
}

module.exports = {register,login,get}