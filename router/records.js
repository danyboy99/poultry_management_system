const express = require("express");
const recordsController = require("../controller/records");
const { getAllBirdPen, getAllFeedDetails } = require("../config/tools");
const Customer = require("../model/Customer");
const Supplier = require("../model/Supplier");
const EggType = require("../model/eggType");
const router = express.Router();
const { desideAdminStatus, feedReorderAlart } = require("../config/tools");

//protected route section
const isLoggedIn = (req, res, next) => {
  let errMsg = [];
  if (req.isAuthenticated()) {
    return next();
  }
  errMsg.push("Please login to access this page");
  req.flash("error", errMsg);
  res.redirect("/");
};
// new routes for the new screen i am migrating to
// create Daily Production Record  input form screen
router.get("/create-dailyproductionrecord", isLoggedIn, async (req, res) => {
  let feedcode = await getAllFeedDetails();
  let pens = await getAllBirdPen();
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let eggType = await EggType.find();
  let adminstatus = desideAdminStatus(req.user);
  let reorderMsg = await feedReorderAlart();
  return res.render("pages/createdailyproductionrecord", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    feedcode,
    pens,
    eggType,
    user: req.user, // Add user info for header
    reorderMsg,
  });
});
//create Sales record input form screen
router.get("/create-salesrecord", isLoggedIn, async (req, res) => {
  let customer = await Customer.find();
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let eggType = await EggType.find();
  let adminstatus = desideAdminStatus(req.user);
  let reorderMsg = await feedReorderAlart();
  return res.render("pages/createsalesrecord", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    customer,
    eggType,
    user: req.user, // Add user info for header
    reorderMsg,
  });
});
// create supplies record input form screen
router.get("/create-suppliesrecord", isLoggedIn, async (req, res) => {
  let feedTypeDetails = await getAllFeedDetails();
  let supplier = await Supplier.find();
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  let reorderMsg = await feedReorderAlart();
  return res.render("pages/createsuppliesrecord", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    feedDetails: feedTypeDetails,
    supplier,
    user: req.user, // Add user info for header
    reorderMsg,
  });
});
// create medication record input form screen
router.get("/create-medicationrecord", isLoggedIn, async (req, res) => {
  let pens = await getAllBirdPen();
  let supplier = await Supplier.find();
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  let reorderMsg = await feedReorderAlart();
  return res.render("pages/createmedicationrecord", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    pens,
    supplier,
    user: req.user, // Add user info for header
    reorderMsg,
  });
});
router.get(
  "/alldeleteddailyproduct",
  recordsController.getAllDeletedDailyProductionRecords
);
router.get("/allproductionrecord", recordsController.getAllProductionRecord);

router.post("/dailyproduction", recordsController.createDailyProductionRecord);

router.post("/medication", recordsController.createMedicationRecord);

router.get("/allmedicationrecord", recordsController.getAllMedicationRecord);

router.post("/sales", recordsController.createSalesRecord);

router.get("/allsalesrecord", recordsController.getAllSalesRecord);

router.get("/allsuppliesrecord", recordsController.getAllSuppliesRecord);

router.post("/supplies", recordsController.createSuppliesRecord);

router.post("/deletedailyproduction", recordsController.deleteDailyProduction);

router.post("/deletemedication", recordsController.deleteMedicationRecord);

router.post("/deletesupplies", recordsController.deleteSuppliesRecord);

router.post("/deletesales", recordsController.deleteSalesRecord);

// POST routes for new record creation pages
router.post(
  "/create-dailyproductionrecord",
  isLoggedIn,
  recordsController.createNewDailyProductionRecord
);
router.post(
  "/create-salesrecord",
  isLoggedIn,
  recordsController.createNewSalesRecord
);
router.post(
  "/create-suppliesrecord",
  isLoggedIn,
  recordsController.createNewSuppliesRecord
);
router.post(
  "/create-medicationrecord",
  isLoggedIn,
  recordsController.createNewMedicationRecord
);

module.exports = router;
