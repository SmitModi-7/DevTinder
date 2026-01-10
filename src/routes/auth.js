const express = require("express");
const { validateSignUp, validateLogin } = require("../utils/validator");
const {User} = require('../models/user')
const bcrypt = require("bcrypt");
const { AppError } = require("../error/customerror");

const router = express.Router()

// Add a new user
router.post("/signup", validateSignUp, async (req, res, next) => {
  try {
    userPass = req.body.password;
    //Passing original password and salt rounds, it return hashed password
    userHashPass = await bcrypt.hash(userPass, 12);

    //Creating new user
    const user = await User({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      password: userHashPass,
    });

    //Saving the user
    await user.save();
    res.status(201).send("User is successfuly created");
  } catch (err) {
    //If any error occurs while creating a user
    next(err);
  }
});


// Verifying user through login
router.post("/login", validateLogin, async (req, res, next) => {
  try {
    //? -> if question mark is there then it does not throw undefined req body error
    //But above case won't happen in our case at input will alredy be sanitized and validated inside validateLogin middleware/function
    userEmail = req.body?.email;
    userPass = req.body?.password;

    //Finding user with specfic email in Database
    const user = await User.findOne({ email: userEmail });
    if (!user) {
        throw new AppError("Invalid Credentials! Please enter valid email/password", 401)
    }

    //Validating password
    const validatePassword = await user.validatePassword(userPass);

    if (!validatePassword) {
      throw new AppError("Invalid Credentials! Please enter valid email/password", 401)
    }

    //Creating auth token
    const token = await user.getJWT()

    //Setting the token in cookie
    res.cookie("tokenVal", token, {
        httpOnly: true,  //Against XSS protection -> attackers cant read JS
        secure: true,    //Cookies will only be send with https request in encrypted format
        sameSite: "lax", //CSRF request cant be made
        maxAge: 24 * 60 * 60 * 1000
    })

    res.send("Login Successfull")

  } catch (err) {
    next(err);
  }
});


router.post("/logout",async (req, res, next) => {
  try
  {
    //Clearing cookies - //Logging out
    res.clearCookie("tokenVal")
    res.send("Logout Succesfull")

  } catch(err) {
    next(err);
  }
})

module.exports = router;
