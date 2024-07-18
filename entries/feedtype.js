var EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
  name: "feedtype",
  tableName: "feedtype",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    code: {
      type: "varchar",
    },
    type: {
      type: "varchar",
    },
    Disc: {
      type: "varchar",
    },
  },
});
