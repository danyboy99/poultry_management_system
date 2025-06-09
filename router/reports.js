const express = require("express");
const reportController = require("../controller/report");
const SuppliesRecord = require("../model/SuppliesRecord");
const SalesRecord = require("../model/SalesRecord");
const DailyProductionRecord = require("../model/DailyProductionRecord");
const MedicationRecord = require("../model/MedicationRecord");

const router = express.Router();

router.get("/dailyproduction", async (req, res) => {
  const allDailyProduction = await DailyProductionRecord.find();

  return res.render("dailyproductionreport", {
    dailyproduction: allDailyProduction,
  });
});

router.get("/supplies", async (req, res) => {
  const allSuppliesReport = await SuppliesRecord.find();

  return res.render("suppliesreport", {
    Supplies: allSuppliesReport,
  });
});
router.get("/sales", async (req, res) => {
  const allSalesRecord = await SalesRecord.find();
  return res.render("salesreport", {
    Sales: allSalesRecord,
  });
});
router.get("/medication", async (req, res) => {
  const allMedicationRecord = await MedicationRecord.find();

  return res.render("medicationreport", {
    Medication: allMedicationRecord,
  });
});
router.post("/dailyproduction", reportController.getdailyProductionRecord);
router.post("/medication", reportController.getMedicationRecord);
router.post("/sales", reportController.getSalesRecord);
router.post("/supplies", reportController.getSuppliesRecord);

module.exports = router;
