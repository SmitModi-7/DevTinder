const mongoose = require("mongoose");
const validator = require("validator");

const UserSchema = mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 2,
      maxLength: 100,
    },

    lastName: {
      type: String,
      minLength: 2,
      maxLength: 100,
    },

    middleName: {
      type: String,
      maxLength: 100,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: (value) => {
          if (!validator.isEmail(value)) {
            throw new Error("Please Enter a Valid Email");
          }
        },
      },
    },

    age: {
      type: Number,
      min: 18,
    },

    gender: {
      type: String,
      validate: {
        validator: (value) => {
          //If gender is not male or female or other then throw a error
          if(!["male","female","others"].includes(value.toLowerCase())){
            throw new Error("Please Enter a Valid Gender")
          }
        }
      }
    },

    password: {
      type: String,
      required: true,
      validate: {
        validator: (value) => {
          if(!validator.isStrongPassword(value)){
            throw new Error("Plase Enter a Valid Password")
          }
        }
      }
    },

    profilePhoto: {
      type: String,
      default:
        "https://www.vhv.rs/viewpic/ioJThwo_men-profile-icon-png-image-free-download-searchpng/",
      validate: {
        validator: (value) => {
          if(!validator.isURL(value)) {
            throw new Error("Please Upload a photo with proper URL")
          }
        }
      }
    },

    aboutMe: {
      type: String,
      default: "I love Dev Tinder",
      minLength: 5,
      maxLength: 250,
    },

    skills: {
      type: [String],
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", UserSchema);
module.exports = { User };
