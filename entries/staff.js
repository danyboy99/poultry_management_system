var EntitySchema = require("typeorm").EntitySchema;

// @Entity('staff')
// export class Staff extends BaseEntity{
//     @PrimaryGeneratedColumn("uuid")

//     @Column()
//     staff_no
// }

module.exports = new EntitySchema({
  name: "staff",
  tableName: "staff",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    staff_no: {
      type: "varchar",
      unique: true,
    },
    level: {
      type: "varchar",
    },
    name: {
      type: "varchar",
    },
    address: {
      type: "varchar",
    },
    account_no: {
      type: "numeric",
    },
    bank: {
      type: "varchar",
    },
    guarantor: {
      type: "varchar",
    },
    password: {
      type: "varchar",
    },
  },
});
