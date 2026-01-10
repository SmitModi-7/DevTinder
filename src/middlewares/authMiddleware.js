const {User} = require('../models/user')
const {AppError} = require('../error/customerror')
const jwt = require('jsonwebtoken')

const userAuth = async(req, res ,next) => {
    try {
        //Getting the token from cookie
        const token = req.cookies.tokenVal
        if (!token) {
            //Unauthorized to access profile
            throw new AppError("Login to access profile",401)
        }

        //Finding the user
        const decoded = jwt.verify(token, process.env.SECRET_KEY)

        const user = await User.findOne({
            _id: decoded._id
        })

        if (!user) {
            throw new AppError("User not found",404)
        }

        //Attaching the user
        req.user = user

        next();
    } catch(err) {
        next(err);
    }
 }

 module.exports = {userAuth}
