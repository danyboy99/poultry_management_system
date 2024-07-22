const databaseConnect = require("../config/databaseconfig");
const dailyProductionRecord = require("../entries/daily-production-record");
const medicationRecord = require("../entries/medication-record");
const salesRecord = require("../entries/sales-record");
const suppliesRecord = require("../entries/supplies-record");

const getdailyProductionRecord = async (req, res) => {
  try {
    const { date_from, date_to } = req.body;
    const dailyproductionRecordRepo = databaseConnect.getRepository(
      dailyProductionRecord
    );
    const foundRecord = await dailyproductionRecordRepo
      .createQueryBuilder("record")
      .where("record.date >= :date_from", { date_from }) // Use the correct parameter name
      .andWhere("record.date <= :date_to", { date_to }) // Use the correct parameter name
      .orderBy("record.date", "ASC")
      .getMany();
    if (!foundRecord) {
      return res.json("no record found");
    }
    return res.json(foundRecord);
  } catch (err) {
    console.log(err);
    return res.json(err.message);
  }
};

const getMedicationRecord = async (req, res) => {
  try {
    const { date_from, date_to } = req.body;
    const medicationRecordRepo =
      databaseConnect.getRepository(medicationRecord);
    const foundRecord = await medicationRecordRepo
      .createQueryBuilder("record")
      .where("record.date >= :date_from", { date_from }) // Use the correct parameter name
      .andWhere("record.date <= :date_to", { date_to }) // Use the correct parameter name
      .orderBy("record.date", "ASC")
      .getMany();
    if (!foundRecord) {
      return res.json("no record found");
    }
    return res.json(foundRecord);
  } catch (err) {
    console.log(err);
    return res.json(err.message);
  }
};

const getSuppliesRecord = async (req, res) => {
  try {
    const { date_from, date_to } = req.body;
    const supplisRecordRepo = databaseConnect.getRepository(suppliesRecord);
    const foundRecord = await supplisRecordRepo
      .createQueryBuilder("record")
      .where("record.date >= :date_from", { date_from }) // Use the correct parameter name
      .andWhere("record.date <= :date_to", { date_to }) // Use the correct parameter name
      .orderBy("record.date", "ASC")
      .getMany();
    if (!foundRecord) {
      return res.json("no record found");
    }
    return res.json(foundRecord);
  } catch (err) {
    console.log(err);
    return res.json(err.message);
  }
};
const getSalesRecord = async (req, res) => {
  try {
    const { date_from, date_to } = req.body;
    const salesRecordRepo = databaseConnect.getRepository(salesRecord);
    const foundRecord = await salesRecordRepo
      .createQueryBuilder("record")
      .where("record.date >= :date_from", { date_from }) // Use the correct parameter name
      .andWhere("record.date <= :date_to", { date_to }) // Use the correct parameter name
      .orderBy("record.date", "ASC")
      .getMany();
    if (!foundRecord) {
      return res.json("no record found");
    }
    return res.json(foundRecord);
  } catch (err) {
    console.log(err);
    return res.json(err.message);
  }
};
module.exports = {
  getdailyProductionRecord,
  getMedicationRecord,
  getSuppliesRecord,
  getSalesRecord,
};
