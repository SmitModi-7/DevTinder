//{express} -> This destructuring will not work here as there is no propery express which is being exported, it exports a function named createApplication()
const express = require("express");

//Getting variables from our environment
require("dotenv").config();

//Getting the function to connect to database
const { dbconnect } = require("./config/database");

//Getting the user model
const { User } = require("./models/user");

//For creating/Verfiying jwt tokens
const jwt = require("jsonwebtoken");

//for hashing the password
const bcrypt = require("bcrypt");

const cookieparser = require("cookie-parser");

//Getting the validator helper functions
const { validateSignUp, validateLogin } = require("./utils/validator");

const {AppError} = require('./error/customerror')

//Creating express application
app = express();

dbconnect()
  .then(() => {
    console.log("Connection to Database is Successful");

    //Application server depends on database connection (just like wait_for_db command in django)
    //Only start the application and start listening to incoming request when the database is connected successfully
    const server = app.listen(process.env.PORT, () => {
      console.log(
        "Application started listening to request on server:",
        process.env.PORT
      );
    });
  })
  .catch((err) => {
    console.log("Database connection failed due to: ", err.message);
    process.exit(1);
  });

//Getting middleware functions
const { logger } = require("./middlewares/loggerMiddleware");

//Logging Requests
/* app.use needs reference to the function i.e. if i write logger() like this and call the function then it will call it
synchronously and will throw a error */

//ALL THE MIDDLEWARES ARE LISTED BELOW
//Logging the requests
app.use(logger);
//Converting the Json Data from request to JS Object which can be saved to DB
app.use(express.json());
//Converting the URL Encoded form Data from request to JS Object which can be saved to DB
app.use(express.urlencoded({ extended: true }));
//Parsing the Cookie
app.use(cookieparser());

// const {router} = require('./routes/auth')
const {router} = require('./routes/profile')
app.use("/",router)

//Handling all the errors - common error handler
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  // const message = err.isOperational ? err.message : "Someting went wrong - Internal Server Error";
  const message = err.message
  res.status(statusCode).json({
    "success":"false",
    "message":message
  })
})
