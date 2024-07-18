var EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
  name: "customer",
  tableName: "customer",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    customer_id: {
      type: "varchar",
    },
    name: {
      type: "varchar",
      unique: true,
    },
    address: {
      type: "varchar",
    },
    account_balance: {
      type: "numeric",
    },
    account_no: {
      type: "numeric",
    },
    bank: {
      type: "varchar",
    },
  },
});
