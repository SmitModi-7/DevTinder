const express = require("express");
const { User } = require("../models/user");
const { AppError } = require("../error/customerror");
const { userAuth } = require("../middlewares/authMiddleware");
const { validateUpdate } = require("../utils/validator");

const router = express.Router();

router.get("/profile/view", userAuth, async (req, res, next) => {
  try {
    //Passing the user after authenticating
    res.send(req.user);
  } catch (err) {
    next(err);
  }
});

router.patch("/profile/edit", userAuth, validateUpdate, async (req, res, next) => {

  try {
    const user = await User.findOneAndUpdate({
      _id: req.user._id},{ firstName: req.body.firstName}, {new: true});

    if (!user) {
        throw new AppError("User not found",401)
    }
    // user.save();
    res.send(user);
  } catch (err) {
    next(err);
  }
});


//APIS FROM THIS POINT ARE NOT REQUIRED FOR PRODUCTION
//Get All the users
router.get("/feed", userAuth, async (req, res, next) => {
  try {
    //Getting the list of all users
    const users = await User.find();
    //Sending the list of user
    res.send(users);
  } catch (err) {
    next(err)
  }
});

// //Get user by email
// app.get("/user", async (req, res) => {
//   //Getting the email id from the query parameters
//   const userEmail = req.query.email;
//   try {
//     //Finding the user from the DB with matching email
//     const user = await User.find({
//       email: {
//         //Like operator i.e. finding some part of email in whole emailID
//         $regex: `${userEmail}`,
//       },
//     });
//     if (!user) {
//       res.status(404).send("User not found!");
//     } else {
//       res.send(user);
//     }
//   } catch (err) {
//     res.status(400).send("Something went wrong: " + err.message);
//   }
// });

// //Get user by email
// app.get("/user", async (req, res) => {
//   //Getting the email id from the query parameters
//   const userEmail = req.query.email;
//   try {
//     //Finding the user from the DB with matching email
//     const user = await User.find({
//       email: {
//         //Like operator i.e. finding some part of email in whole emailID
//         $regex: `${userEmail}`,
//       },
//     });
//     if (!user) {
//       res.status(404).send("User not found!");
//     } else {
//       res.send(user);
//     }
//   } catch (err) {
//     res.status(400).send("Something went wrong: " + err.message);
//   }
// });

// //Deleting all the users
// app.delete("/user/all", async (req, res) => {
//   try {
//     console.log("here")
//     //Deleting all
//     await User.deleteMany();
//     res.send("All users are deleted");
//   } catch (err) {
//     console.log(err.message)
//     //If any error occurs while deleting all the users
//     res.status(400).send(err.message);
//   }
// });

// //Delete user by ID
// app.delete("/user", async (req, res) => {
//   try {
//     //Getting the user id to be deleted -> It can also be send as parameter
//     const userID = req.body.id;
//     await User.findByIdAndDelete({ _id: userID });
//     //Counting the no. of users
//     const userCount = await User.countDocuments();
//     res.send("User is deleted\nRemaining Users: " + userCount);
//   } catch (err) {
//     res.status(400).send("Something went wrong: " + err.message);
//   }
// });

// //Update user details
// app.patch("/profile/:id", async (req, res) => {
//   try {
//     const ALLOWED_UPDATES = [
//       "firstName",
//       "middleName",
//       "lastName",
//       "gender",
//       "password",
//       "profilePhoto",
//       "aboutMe",
//       "skills",
//     ];

//     //.every() only returns true when every element passes.
//     //if request.body contains any fields which is not updatable then do not allow to update
//     const isUpdateAllowed = Object.keys(req.body).every((key) => {
//       return ALLOWED_UPDATES.includes(key);
//     });

//     if (!isUpdateAllowed) {
//       throw new Error("Update is not allowed");
//     }

//     //safely returns undefined even if req.params is undefined
//     const userID = req.params?.id;
//     const user = await User.findByIdAndUpdate(userID, req.body, {
//       new: true,
//       runValidators: true,
//     });

//     if (user) {
//       res.send("Data updated successfully for user: " + user);
//     } else {
//       res.status(404).send("No user found");
//     }
//   } catch (err) {
//     res.status(400).send("Cannot update user: " + err.message);
//   }
// });

module.exports = router;
