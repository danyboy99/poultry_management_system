var EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
  name: "supplier",
  tableName: "supplier",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    supplier_id: {
      type: "varchar",
    },
    name: {
      type: "varchar",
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
