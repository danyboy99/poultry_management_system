const express = require("express");
const reportController = require("../controller/report");
const Supplies = require("../entries/supplies-record");
const databaseConnect = require("../config/databaseconfig");
const salesRecord = require("../entries/sales-record");
const dailyProductionRecord = require("../entries/daily-production-record");
const medicationRecord = require("../entries/medication-record");

const router = express.Router();

router.get("/dailyproduction", async (req, res) => {
  const dailyproductionRecordRepo = databaseConnect.getRepository(
    dailyProductionRecord
  );
  const allDailyProduction = await dailyproductionRecordRepo.find();

  return res.render("dailyproductionreport", {
    dailyproduction: allDailyProduction,
  });
});

router.get("/supplies", async (req, res) => {
  const suppliesRecordRepo = databaseConnect.getRepository(Supplies);
  const allSuppliesReport = await suppliesRecordRepo.find();

  return res.render("suppliesreport", {
    Supplies: allSuppliesReport,
  });
});
router.get("/sales", async (req, res) => {
  const salesRecordRepo = databaseConnect.getRepository(salesRecord);
  const allSalesRecord = await salesRecordRepo.find();
  return res.render("salesreport", {
    Sales: allSalesRecord,
  });
});
router.get("/medication", async (req, res) => {
  const medicationRecordRepo = databaseConnect.getRepository(medicationRecord);
  const allMedicationRecord = await medicationRecordRepo.find();

  return res.render("medicationreport", {
    Medication: allMedicationRecord,
  });
});
router.post("/dailyproduction", reportController.getdailyProductionRecord);
router.post("/medication", reportController.getMedicationRecord);
router.post("/sales", reportController.getSalesRecord);
router.post("/supplies", reportController.getSuppliesRecord);

module.exports = router;
