const mongoose = require("mongoose");

const salesRecordSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
    },
    customer: {
      type: String,
      required: true,
    },
    egg_production: [
      {
        eggtype: {
          type: String,
          required: true,
        },
        egg_crate: {
          type: Number,
          required: true,
        },
        egg_production_price: {
          type: Number,
          required: true,
        },
        egg_sales_price: {
          type: Number,
          required: true,
        },
      },
    ],
    total_crate: {
      type: Number,
      required: true,
    },
    total_price: {
      type: Number,
      required: true,
    },
    amount_paid: {
      type: Number,
      required: true,
    },
    remark: {
      type: String,
      required: true,
    },
    staff_name: {
      type: String,
      required: true,
    },
    staff_no: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("SalesRecord", salesRecordSchema);
