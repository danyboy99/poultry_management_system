const express = require("express");
const passport = require("passport");
const reportController = require("../controller/report");
const { desideAdminStatus, feedReorderAlart } = require("../config/tools");
const router = express.Router();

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

router.post(
  "/dailyproduction",
  isLoggedIn,
  reportController.getdailyProductionRecord
);
router.post("/medication", isLoggedIn, reportController.getMedicationRecord);
router.post("/sales", isLoggedIn, reportController.getSalesRecord);
router.post("/supplies", isLoggedIn, reportController.getSuppliesRecord);
// new migrating view
// view dailyproduction record
router.get("/view-dailyproduction", isLoggedIn, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let records = await require("../model/DailyProductionRecord").find();
  let eggTypes = await require("../model/eggType").find();
  let adminstatus = desideAdminStatus(req.user);
  let reorderMsg = await feedReorderAlart();
  return res.render("pages/view-dailyproduction", {
    records,
    eggTypes,
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
    reorderMsg,
  });
});

// viwe sales record
router.get("/view-sales", isLoggedIn, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let records = await require("../model/SalesRecord").find();
  let eggTypes = await require("../model/eggType").find();
  let adminstatus = desideAdminStatus(req.user);
  let reorderMsg = await feedReorderAlart();
  return res.render("pages/view-sales", {
    records,
    eggTypes,
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
    reorderMsg,
  });
});

//view supplies record
router.get("/view-supplies", isLoggedIn, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let records = await require("../model/SuppliesRecord").find();
  let adminstatus = desideAdminStatus(req.user);
  let reorderMsg = await feedReorderAlart();
  return res.render("pages/view-supplies", {
    records,
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
    reorderMsg,
  });
});

//view medication record
router.get("/view-medication", isLoggedIn, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let records = await require("../model/MedicationRecord").find();
  let adminstatus = desideAdminStatus(req.user);
  let reorderMsg = await feedReorderAlart();
  return res.render("pages/view-medication", {
    records,
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
    reorderMsg,
  });
});
module.exports = router;
