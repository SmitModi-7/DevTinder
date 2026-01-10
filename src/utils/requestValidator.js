const { AppError } = require("../error/customerror");
const { User } = require("../models/user");
const { connectionRequestModel } = require("../models/connectionRequests");

const requestValidator = async (req, res, next) => {
  try {
    const toUserId = req.params.userid;
    const status = req.params.status;

    //If user is making request to the same user then throw an error
    if (req.user._id.equals(toUserId)) {
      throw new AppError("Connection request unsuccessfull", 400);
    }

    const user = await User.findById({ _id: toUserId });
    if (!user) {
      throw new AppError(
        "User is not found! Connection Request unsuccesfull",
        400
      );
    }

    //Status can either be interested or ignored
    const ALLOWED_STATUS = ["interested", "ignored"];
    if (!ALLOWED_STATUS.includes(status)) {
      throw new AppError(
        "Invalid request status! Connection Request unsuccesfull",
        400
      );
    }

    //If connection is already send
    const connRequestExists = await connectionRequestModel.findOne({
      $or: [
        { fromUserId: req.user._id, toUserId: toUserId },
        { fromUserId: toUserId, toUserId: req.user._id },
      ],
    });

    if (connRequestExists) {
      throw new AppError("Request is already send!", 400);
    }
    next();
  } catch (err) {
    next(err);
  }
};

const reviewRequestValidator = async (req, res, next) => {
  const status = req.params.status;
  const ALLOWED_STATUS = ["accepted", "rejected"];

  //Status can either be Accepted or Rejected
  if (!ALLOWED_STATUS.includes(status)) {
    throw new AppError(
      "Invalid request status! Status should be either accepted or rejected",
      400
    );
  }

  //Whether request exists or not
  //Logged in user should be to user to accept/reject the request, no other user can do it
  //Only interesered status can be accepted or rejected
  const requestId = req.params.requestid;
  const connRequest = await connectionRequestModel.findOne({
    _id: requestId,
    toUserId: req.user._id,
    status: "interested"
  });

  if (!connRequest) {
    throw new AppError("Connection request does not exist", 400);
  }

  req.connRequest = connRequest;
  next();
};

module.exports = { requestValidator, reviewRequestValidator };
