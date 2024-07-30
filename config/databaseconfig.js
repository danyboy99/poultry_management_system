require("reflect-metadata");
const { DataSource } = require("typeorm");
const staff = require("../entries/staff");
const custumer = require("../entries/customer");
const supplier = require("../entries/supplier");
const birdIntake = require("../entries/bird-intake");
const feedDetails = require("../entries/feed-details");
const dailyProductionRecord = require("../entries/daily-production-record");
const medicationRecords = require("../entries/medication-record");
const salesRecord = require("../entries/sales-record");
const suppliesRecord = require("../entries/supplies-record");
const feedType = require("../entries/feedtype");
const birdPen = require("../entries/bird-pen");
const birdRemove = require("../entries/bird-removed");
const deletedDailyRecord = require("../entries/deleted-daily-record");
const databaseConnect = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5500,
  username: "postgres",
  password: "omotehinse",
  database: "farm-management-11",
  synchronize: true,
  entities: [
    staff,
    custumer,
    supplier,
    birdIntake,
    feedDetails,
    dailyProductionRecord,
    medicationRecords,
    salesRecord,
    suppliesRecord,
    feedType,
    birdPen,
    birdRemove,
    deletedDailyRecord,
  ],
});

databaseConnect.initialize();

module.exports = databaseConnect;
