var EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
  name: "supplies_record",
  tableName: "supplies_record",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    date: {
      type: "date",
    },
    supplier: {
      type: "varchar",
    },
    feed_type: {
      type: "varchar",
    },
    feed_unit: {
      type: "varchar",
    },
    stock_bf: {
      type: "numeric",
    },
    price: {
      type: "numeric",
    },
    quantity: {
      type: "numeric",
    },
    amount: {
      type: "numeric",
    },
    remark: {
      type: "varchar",
    },
    stock_cf: {
      type: "numeric",
    },
    staff_name: {
      type: "varchar",
    },
    staff_no: {
      type: "varchar",
    },
  },
});
