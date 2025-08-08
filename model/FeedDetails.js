const mongoose = require("mongoose");

const feedDetailsSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
    },
    feed_name: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    stock: {
      type: String,
      required: true,
    },
    reorder_L: {
      type: String,
      required: true,
    },
    supplier: {
      type: String,
      required: true,
    },
    unit: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("FeedDetails", feedDetailsSchema);
