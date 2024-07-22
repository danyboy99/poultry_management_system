const express = require("express");
const reportController = require("../controller/report");

const router = express.Router();

router.get("/dailyproduction", (req, res) => {
  return res.render("dailyproductionreport");
});

router.post("/dailyproduction", reportController.getdailyProductionRecord);
router.post("/medication", reportController.getMedicationRecord);
router.post("/sales", reportController.getSalesRecord);
router.post("/supplies", reportController.getSuppliesRecord);

module.exports = router;
