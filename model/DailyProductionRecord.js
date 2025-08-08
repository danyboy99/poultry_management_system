const e = require("connect-flash");
const mongoose = require("mongoose");

const dailyProductionRecordSchema = new mongoose.Schema(
  {
    pen: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    stock_code: {
      type: Number,
      required: true,
    },
    mortality: {
      type: Number,
      required: true,
    },
    feed_code: {
      type: String,
      required: true,
    },
    feed_unit: {
      type: String,
      required: true,
    },
    feed_qty: {
      type: Number,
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
    total_egg_crate: {
      type: Number,
      required: true,
    },
    total_egg_price: {
      type: Number,
      required: true,
    },
    prod_percent: {
      type: Number,
      required: true,
    },
    attendant_name: {
      type: String,
      required: true,
    },
    attendant_staff_no: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "DailyProductionRecord",
  dailyProductionRecordSchema
);
