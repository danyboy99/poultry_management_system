var EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
  name: "bird-pen",
  tableName: "bird-pen",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    code: {
      type: "varchar",
    },
    name: {
      type: "varchar",
    },
    type: {
      type: "varchar",
      nullable: true,
    },
    date: {
      type: "date",
    },
    cage_capacity: {
      type: "numeric",
    },
    stock: {
      type: "numeric",
    },
    batch: {
      type: "varchar",
    },
  },
});
