const mongoose = require("mongoose");

const eggTypeSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
    },
    production_price: {
      type: Number,
      required: true,
    },
    sales_price: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("eggtype", eggTypeSchema);
