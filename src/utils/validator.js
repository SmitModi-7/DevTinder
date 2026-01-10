const { z } = require("zod");
const validator = require("validator");
const { User } = require("../models/user");
const { AppError } = require("../error/customerror");

const validateSignUp = async (req, res, next) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName) {
      throw new AppError("Please enter a valid name", 400);
    }

    if (!email) {
      throw new AppError(
        "Email is a required field. Please enter your Email ID",
        400
      );
    }

    if (!validator.isEmail(email)) {
      throw new AppError("Please enter valid Email ID", 400);
    }

    const user = await User.findOne({ email: email });
    if (user) {
      throw new AppError("Invalid email or password!", 400);
    }

    if (!validator.isStrongPassword(password)) {
      throw new AppError("Please enter a strong password", 400);
    }

    next();
  } catch (err) {
    //If any error occurs while creating a user
    next(err);
  }
};

const validateLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError("Please enter valid credentials", 400);
    }
    next();
  } catch (err) {
    next(err);
  }
};

const validateUpdate = async (req, res, next) => {
  try {
    const ALLOWED_UPDATES = [
      "firstName",
      "lastName",
      "middleName",
      "age",
      "gender",
      "profilePhoto",
      "aboutMe",
      "skills",
    ];

    //.every() only returns true when every element passes.
    //if request.body contains any fields which is not updatable then do not allow to update
    //Checking if update is allowed or not, other than the listed fields no extra fields shoud be updated
    const isUpdateAllowed = Object.keys(req.body).every(key => ALLOWED_UPDATES.includes(key))

    if (!isUpdateAllowed) {
      throw new AppError("Please enter valid data in the fields", 400);
    }

    next();
  } catch (err) {
    next(err);
  }
};
module.exports = { validateSignUp, validateLogin, validateUpdate };
