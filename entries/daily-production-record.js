var EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
  name: "daily_production_record",
  tableName: "daily_production_record",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    pen: {
      type: "varchar",
    },
    date: {
      type: "date",
    },
    stock_code: {
      type: "numeric",
    },
    mortality: {
      type: "numeric",
    },
    feed_code: {
      type: "varchar",
    },
    feed_unit: {
      type: "varchar",
    },
    feed_qty: {
      type: "numeric",
    },
    price: {
      type: "numeric",
    },
    totalAmt: {
      type: "numeric",
    },
    big_Eggs: {
      type: "numeric",
    },
    unsorted_Eggs: {
      type: "numeric",
    },
    small: {
      type: "numeric",
    },
    total_crates: {
      type: "numeric",
    },
    egg_Pieces: {
      type: "numeric",
    },
    prod_percent: {
      type: "numeric",
    },
  },
});
