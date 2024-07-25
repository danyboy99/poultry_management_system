const express = require("express");
const managementControll = require("../controller/managemant");
const passport = require("passport");
const { getAllBirdPen, getAllFeedCode } = require("../config/tools");
const birdTypes = require("../entries/typeofbird");
const router = express.Router();

//protected route section
const isLoggedIn = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect("/");
};

router.post("/createstaff", managementControll.createStaff);
router.get("/createstaff", (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  return res.render("createstaff", {
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
  });
});
router.get("/createcustomer", (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  return res.render("createcustomer", {
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
  });
});

router.get("/createsupplier", (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  return res.render("createsupplier", {
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
  });
});
router.get("/birdintake", async (req, res) => {
  const pens = await getAllBirdPen();
  const birdType = birdTypes;
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  return res.render("createbirdintake", {
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    pens,
    birdType,
  });
});
router.post("/birdintake", managementControll.createBirdIntake);
router.get(
  "/findstaffbystaffno/:staffno",
  managementControll.findStaffByStaffNo
);

router.get("/homepage", isLoggedIn, async (req, res) => {
  const pens = await getAllBirdPen();
  const user = req.user;
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let directorStatus = false;
  if (user.level == "director") {
    directorStatus = true;
  }
  return res.render("homepage", {
    directorStatus,
    profile: user,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    pens,
  });
});
router.get("/allbirdintake", managementControll.getAllBirdInTake);
router.get("/feedtype", (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  return res.render("feedTypes", {
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
  });
});
router.get("/feeddetails", async (req, res) => {
  let feedcode = await getAllFeedCode();
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  return res.render("feedDetails", {
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    feedcode,
  });
});
router.get("/updatecustomer", (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  return res.render("updatecustomer", {
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
  });
});
router.get("/updatesupplier", (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  return res.render("updatesupplier", {
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
  });
});
router.get("/updatestaff", (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  return res.render("updatestaff", {
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
  });
});
router.get("/birdpen", (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  return res.render("createbirdpen", {
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
  });
});
router.get("/birdremoved", async (req, res) => {
  const pens = await getAllBirdPen();
  const birdType = birdTypes;
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  return res.render("createbirdremoved", {
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    pens,
    birdType,
  });
});
router.get("/recorddetails", (req, res) => {
  return res.render("recorddetailsscreen");
});
router.post("/birdremoved", managementControll.createBirdRemoved);
router.get("/allbirdremoved", managementControll.getAllBirdRemoved);
router.get("/allbirdpen", managementControll.getAllBirdPen);
router.post("/birdpen", managementControll.createBirdPen);
router.post("/updatestaff", managementControll.updateStaff);
router.post("/updatesupplier", managementControll.updateSupplier);
router.post("/updatecustomer", managementControll.updateCustomer);
router.get("/allfeeddetails", managementControll.getAllFeedDetails);
router.post("/feeddetails", managementControll.createFeedDetails);
router.post("/feedtype", managementControll.createFeedTypes);
router.get("/allfeedtype", managementControll.getAllFeedType);
router.get("/getallstaff", managementControll.getAllStaff);

router.post("/createsupplier", managementControll.createSupplier);

router.get("/getallsupplier", managementControll.getAllSupplier);

router.post("/createcustomer", managementControll.createCustomer);

router.get("/getallcustomer", managementControll.getAllCustomer);

//unprotected route

router.post(
  "/login",
  passport.authenticate("staff.login", {
    failureRedirect: "/",
    failureFlash: true,
    successRedirect: "/management/homepage",
  })
);

module.exports = router;
