const mongoose = require("mongoose");
const { request } = require("express");

const connectionRequestSchema = mongoose.Schema(
  {
    fromUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    toUserId: {
      type: mongoose.Schema.Types.ObjectId,
       ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: {
        values: ["ignored", "interested", "accepted", "rejected"],
        message: `{VALUE} is incorrect status type`,
      },
    },
  },
  {
    timestamps: true,
  }
);

connectionRequestSchema.statics.getWithUserFullNames = function (matchQuery) {
  return this.aggregate([
    {$match: matchQuery},
    {
      $lookup: {
        from: "users",
        localField: "fromUserId",
        foreignField: "_id",
        as: "fromUser",
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "toUserId",
        foreignField: "_id",
        as: "toUser",
      },
    },
    {
      $addFields: {
        fromUserFullName: {
          $cond: [
            { $gt: [{ $size: "$fromUser" }, 0] },
            {
              $concat: [
                { $ifNull: [{ $arrayElemAt: ["$fromUser.firstName", 0] }, ""] },
                " ",
                { $ifNull: [{ $arrayElemAt: ["$fromUser.lastName", 0] }, ""] },
              ],
            },
            null,
          ],
        },
        toUserFullName: {
          $cond: [
            { $gt: [{ $size: "$toUser" }, 0] },
            {
              $concat: [
                { $ifNull: [{ $arrayElemAt: ["$toUser.firstName", 0] }, ""] },
                " ",
                { $ifNull: [{ $arrayElemAt: ["$toUser.lastName", 0] }, ""] },
              ],
            },
            null,
          ],
        },
      },
    },
    {
      $project: {
        fromUser: 0,
        toUser: 0,
      },
    },
  ]);
};

connectionRequestSchema.index({fromUserId:1, toUserId: 1})
const connectionRequestModel = new mongoose.model("connectionRequest",connectionRequestSchema)
module.exports = { connectionRequestModel };
