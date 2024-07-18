var EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
  name: "sales_record",
  tableName: "sales_record",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    date: {
      type: "date",
    },
    customer: {
      type: "varchar",
    },
    egg_size: {
      type: "varchar",
    },
    price: {
      type: "numeric",
    },
    no_of_crate: {
      type: "numeric",
    },
    amount: {
      type: "numeric",
    },
    remark: {
      type: "varchar",
    },
    staff_name: {
      type: "varchar",
    },
    staff_no: {
      type: "varchar",
    },
  },
});
