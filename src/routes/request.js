const { userAuth } = require("../middlewares/authMiddleware");
const { requestValidator, reviewRequestValidator } = require("../utils/requestValidator")
const express = require("express");
const router = express.Router();
const { AppError } = require("../error/customerror");
const { connectionRequestModel } = require("../models/connectionRequests");

router.post(
  "/request/send/:status/:userid",
  userAuth,
  requestValidator,
  async (req, res, next) => {
    try {
      const connectionRequest = await connectionRequestModel({
        fromUserId: req.user._id,
        toUserId: req.params.userid,
        status: req.params.status,
      });

      const requestData = await connectionRequest.save();

      res.json({
        "Message": "Connection is Successfull",
        "Data": requestData
      })

    } catch (err) {
      next(err);
    }
  }
);

router.post(
  "/request/review/:status/:requestid",
  userAuth,
  reviewRequestValidator,
  async (req, res, next) => {
    try {
      const connRequest = req.connRequest
      //changing the status
      connRequest.status = req.params.status
      const connData = await connRequest.save()
      res.json({
        "Message": "Request status updated",
        "connection": connData
      })
    }catch(err) {
      next(err)
    }
  }
);


//DELETE THIS DON'T USE FOR PRODUCTION
router.get(
  "/requests",
  userAuth,
  async (req, res, next) => {
    try {
      data = await connectionRequestModel.getWithUserFullNames({})
      res.json({
        "Data": data
      })
    }catch(err) {
      next(err)
    }
  }
);

//DELETE THIS DON'T USE FOR PRODUCTION
router.delete(
  "/requests",
  async (req, res, next) => {
    try {
      data = await connectionRequestModel.deleteMany({})
      res.json({
        "Data": data
      })
    }catch(err) {
      next(err)
    }
  }
);

//DELETE THIS DON'T USE FOR PRODUCTION
router.delete(
  "/requests/:reqId",
  async (req, res, next) => {
    try {
      data = await connectionRequestModel.deleteOne({_id:req.params.reqId})
      res.json({
        "Data": data
      })
    }catch(err) {
      next(err)
    }
  }
);

module.exports = router;

