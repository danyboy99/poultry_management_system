const express = require("express");
const router = express.Router();
const deleteRecordControll = require("../controller/deleterecord");
const { desideAdminStatus } = require("../config/tools");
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
const isAdmin = (req, res, next) => {
  let errMsg = [];
  let adminstatus = desideAdminStatus(req.user);
  if (adminstatus) {
    return next();
  }

  errMsg.push("You are not allowed in this routes !");
  req.flash("error", errMsg);
  res.redirect("/management/homepage");
};
router.get(
  "/birdintake/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteBirdIntake
);
router.get(
  "/birdpen/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteBirdPen
);
router.get(
  "/birdremove/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteBirdRemove
);
router.get(
  "/feedtype/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteFeedType
);
router.get(
  "/feeddetails/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteFeedDetails
);
router.get(
  "/customer/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteCustomer
);
router.get("/staff/:id", isLoggedIn, isAdmin, deleteRecordControll.deleteStaff);
router.get(
  "/supplier/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteSupplier
);
router.get(
  "/eggtype/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteEggType
);
router.get(
  "/dailyproductionrecord/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteDailyProductionRecord
);
router.get(
  "/medicationrecord/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteMedicationRecord
);
router.get(
  "/salesrecord/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteSalesRecord
);
router.get(
  "/suppliesrecord/:id",
  isLoggedIn,
  isAdmin,
  deleteRecordControll.deleteSuppliesRecord
);

module.exports = router;
