var EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
  name: "bird-intake",
  tableName: "bird-intake",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    batch_code: {
      type: "varchar",
    },
    type: {
      type: "varchar",
    },
    date_taken: {
      type: "date",
    },
    supplier: {
      type: "varchar",
    },
    pen: {
      type: "varchar",
    },
    price: {
      type: "numeric",
    },
    cost: {
      type: "numeric",
    },
    date_dispc: {
      type: "varchar",
    },
    level: {
      type: "varchar",
    },
    attenedant_name: {
      type: "varchar",
    },
    attenedant_staff_no: {
      type: "varchar",
    },
  },
});
