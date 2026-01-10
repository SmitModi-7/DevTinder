//Creating a router object
const router = express.Router();

router.post("/signup", async (req, res, next) => {
  try {
    const firstName = "Steve"
    const lastName = 'Rogers'
    email = req.query.email
    userPass = req.query.password;
    console.log(email)
    console.log(userPass)
    //Passing original password and salt rounds, it return hashed password
    userHashPass = await bcrypt.hash(userPass, 12);

    //Creating new user
    const user = await User({
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: userHashPass
    });

    //Saving the user
    await user.save();
    console.log("success")
    res.status(201).send("User is successfuly created");
  } catch (err) {
    //If any error occurs while creating a user
    next(err);
  }
});


router.post("/login", async (req, res, next) => {
    try{
    console.log("Here bro")
    userEmail = req.query.email
    userPass = req.query.password

    const user = await User.findOne({email: userEmail})
    if(!user) {
        throw new AppError("Invalid Credentials! Please enter valid email/password", 401)
    }

    //Getting the hashed password from user
    const userHashPass = user.password
    const isValidPassword = await bcrypt.compare(userPass, userHashPass)
    if(!isValidPassword) {
        throw new AppError("Invalid Credentials! Please enter valid email/password", 401)
    }
    console.log("here")
    const token = jwt.sign({_id:user._id},"TOPSECRET")
    res.cookie("tokenVal", token, {
    })
    console.log(token);

    res.send("Login Successfull")
    } catch(err) {
        next(err)
    }
});
