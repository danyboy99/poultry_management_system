var EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
  name: "medication_record",
  tableName: "medication_record",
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
    medication_desc: {
      type: "varchar",
    },
    drug: {
      type: "varchar",
    },
    supplier: {
      type: "varchar",
    },
    quantity: {
      type: "numeric",
    },
    price: {
      type: "numeric",
    },
    amount: {
      type: "numeric",
    },
  },
});
