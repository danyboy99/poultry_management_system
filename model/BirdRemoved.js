const mongoose = require("mongoose");

const birdRemovedSchema = new mongoose.Schema(
  {
    batch_code: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    date_taken: {
      type: Date,
      required: true,
    },
    no_of_bird: {
      type: Number,
      required: true,
    },
    pen: {
      type: String,
      required: true,
    },
    level: {
      type: String,
      required: true,
    },
    stock_bf: {
      type: Number,
      required: true,
    },
    stock_af: {
      type: Number,
      required: true,
    },
    reason_for_removal: {
      type: String,
      required: true,
    },
    sales_price_per_bird: {
      type: Number,
      required: true,
    },
    total_amount: {
      type: Number,
      required: true,
    },
    amount_paid: {
      type: Number,
      required: true,
    },
    attenedant_name: {
      type: String,
      required: true,
    },
    attenedant_staff_no: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("BirdRemoved", birdRemovedSchema);
