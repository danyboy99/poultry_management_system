var EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
  name: "feed-detail",
  tableName: "feed-detail",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    code: {
      type: "varchar",
    },
    stock: {
      type: "varchar",
    },
    reorder_L: {
      type: "varchar",
    },
    supplier: {
      type: "varchar",
    },
    unit: {
      type: "varchar",
    },
    price: {
      type: "numeric",
    },
  },
});
