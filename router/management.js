const express = require("express");
const managementControll = require("../controller/managemant");
const passport = require("passport");
const {
  getAllBirdPen,
  getAllFeedCode,
  getAllSupplier,
} = require("../config/tools");
const birdTypes = require("../model/TypeOfBird");
const router = express.Router();
const FeedDetails = require("../model/FeedDetails");
const FeedType = require("../model/FeedType");
const Supplier = require("../model/Supplier");
const { render } = require("ejs");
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
router.post(
  "/createstaff",
  isLoggedIn,
  isAdmin,
  managementControll.createStaff
);

router.get(
  "/findstaffbystaffno/:staffno",
  isLoggedIn,
  managementControll.findStaffByStaffNo
);

router.get("/allbirdintake", isLoggedIn, managementControll.getAllBirdInTake);
router.get("/allbirdremoved", isLoggedIn, managementControll.getAllBirdRemoved);
router.get("/allbirdpen", isLoggedIn, managementControll.getAllBirdPen);
router.post("/birdintake", isLoggedIn, managementControll.createBirdIntake);
router.post("/birdremoved", isLoggedIn, managementControll.createBirdRemoved);
router.post("/birdpen", isLoggedIn, managementControll.createBirdPen);
router.post(
  "/feeddetails",
  isLoggedIn,
  isAdmin,
  managementControll.createFeedDetails
);
router.post("/feedtype", isLoggedIn, managementControll.createFeedTypes);
router.get("/allfeedtype", isLoggedIn, managementControll.getAllFeedType);
router.get("/alleggtype", isLoggedIn, managementControll.getAllEggType);
router.get("/getallstaff", isLoggedIn, managementControll.getAllStaff);
router.post("/create-eggtype", isLoggedIn, managementControll.createEggType);
router.post(
  "/createsupplier",
  isLoggedIn,
  isAdmin,
  managementControll.createSupplier
);
router.get("/getallsupplier", isLoggedIn, managementControll.getAllSupplier);
router.post(
  "/createcustomer",
  isLoggedIn,
  isAdmin,
  managementControll.createCustomer
);
router.get("/getallcustomer", isLoggedIn, managementControll.getAllCustomer);

// Search customer by name (case-insensitive)
router.get(
  "/searchcustomer/:name",
  isLoggedIn,
  managementControll.searchCustomerByName
);

// Search staff by name (case-insensitive)
router.get(
  "/searchstaff/:name",
  isLoggedIn,
  managementControll.searchStaffByName
);

// Search supplier by name (case-insensitive)
router.get(
  "/searchsupplier/:name",
  isLoggedIn,
  managementControll.searchSupplierByName
);

//search birdpen by code
router.get(
  "/searchbirdpen/:code",
  isLoggedIn,
  managementControll.searchBirdPenByCode
);

//search feedtype by code
router.get(
  "/searchfeedtype/:code",
  isLoggedIn,
  managementControll.searchFeedTypeByCode
);

router.get(
  "/filter-birdintake/:from/:to",
  isLoggedIn,
  managementControll.filterBirdIntake
);
router.get(
  "/filter-birdpen/:from/:to",
  isLoggedIn,
  managementControll.filterBirdPen
);
router.get(
  "/filter-birdremove/:from/:to",
  isLoggedIn,
  managementControll.filterBirdRemove
);
router.get(
  "/filter-feedtype/:from/:to",
  isLoggedIn,
  managementControll.filterFeedType
);
router.get(
  "/filter-feeddetails/:from/:to",
  managementControll.filterFeedDetails
);
router.get(
  "/filter-customer/:from/:to",
  isLoggedIn,
  managementControll.filterCustomer
);
router.get(
  "/filter-staff/:from/:to",
  isLoggedIn,
  managementControll.filterStaff
);
router.get(
  "/filter-supplier/:from/:to",
  isLoggedIn,
  managementControll.filterSupplier
);
router.get("/logout", (req, res) => {
  req.logout();
  res.redirect("/");
});
// new frontend view
// homepage index router
router.get("/homepage", isLoggedIn, (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/homepage", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
// create bird pen input form screen
router.get("/create-birdpen", isLoggedIn, (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/createbirdpen", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
//create feedtype input form screen
router.get("/create-feedtype", isLoggedIn, (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/createfeedtype", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
// create feed details input form screen
router.get("/create-feeddetails", isLoggedIn, async (req, res) => {
  let feedcode = await FeedType.find();
  let supplier = await getAllSupplier();
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/createfeeddetails", {
    adminstatus,
    feedcode,
    supplier,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
// create bird intake input form screen
router.get("/create-birdintake", isLoggedIn, async (req, res) => {
  let pens = await getAllBirdPen();
  let supplier = await Supplier.find();
  let birdType = birdTypes;
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/createbirdintake", {
    adminstatus,
    pens,
    supplier,
    birdType,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
// create bird removal input form screen
router.get("/create-birdremoval", isLoggedIn, async (req, res) => {
  let pens = await getAllBirdPen();
  let birdType = birdTypes;
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/createbirdremoval", {
    adminstatus,
    pens,
    birdType,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
//create Staff input form Screen
router.get("/create-staff", isLoggedIn, isAdmin, (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/createstaff", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
//create customer input form Screen
router.get("/create-customer", isLoggedIn, isAdmin, (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/createcustomer", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
//create Supplier input form screen
router.get("/create-supplier", isLoggedIn, isAdmin, (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/createsupplier", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
// create Eggtype input form screen
router.get("/create-eggtype", isLoggedIn, (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/createeggtype", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});

// view feed details record
router.get("/view-feeddetails", isLoggedIn, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let feedDetails = await require("../model/FeedDetails").find();
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/view-feeddetails", {
    adminstatus,
    records: feedDetails,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
// view feed type record
router.get("/view-feedtype", isLoggedIn, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let feedType = await require("../model/FeedType").find();
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/view-feedtype", {
    adminstatus,
    records: feedType,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});

// view bird pen record
router.get("/view-birdpen", isLoggedIn, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let birdPen = await require("../model/BirdPen").find();
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/view-birdpen", {
    adminstatus,
    records: birdPen,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
// view bird intake record
router.get("/view-birdintake", isLoggedIn, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let birdIntake = await require("../model/BirdIntake").find();
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/view-birdintake", {
    adminstatus,
    records: birdIntake,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});

// view bird removal record
router.get("/view-birdremove", isLoggedIn, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let birdRemoved = await require("../model/BirdRemoved").find();
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/view-birdremove", {
    adminstatus,
    records: birdRemoved,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});

// view egg type record
router.get("/view-eggtype", isLoggedIn, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let eggType = await require("../model/eggType").find();
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/view-eggtype", {
    adminstatus,
    records: eggType,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});

// view staff record
router.get("/view-staff", isLoggedIn, isAdmin, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let records = await require("../model/Staff").find();
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/view-staff", {
    adminstatus,
    records,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});

// view customer record
router.get("/view-customer", isLoggedIn, isAdmin, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let records = await require("../model/Customer").find();
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/view-customer", {
    adminstatus,
    records,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});
// view supplier record
router.get("/view-supplier", isLoggedIn, isAdmin, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let records = await require("../model/Supplier").find();
  let adminstatus = desideAdminStatus(req.user);
  return res.render("pages/view-supplier", {
    adminstatus,
    records,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    user: req.user, // Add user info for header
  });
});

//update routes
router.get("/update-customer", isLoggedIn, isAdmin, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  let customer = await require("../model/Customer").find();
  return res.render("pages/update-customer", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    customer,
    user: req.user, // Add user info for header
  });
});
router.get("/update-supplier", isLoggedIn, isAdmin, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  let supplier = await require("../model/Supplier").find();
  return res.render("pages/update-supplier", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    supplier,
    user: req.user, //
  });
});
router.get("/update-staff", isLoggedIn, isAdmin, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  let staff = await require("../model/Staff").find();
  return res.render("pages/update-staff", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    staff,
    user: req.user, //
  });
});
router.get("/update-birdpen", isLoggedIn, isAdmin, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  let birdpen = await require("../model/BirdPen").find();
  return res.render("pages/update-birdpen", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    birdpen,
    user: req.user, // Add user info for header
  });
});
router.get("/update-feedtype", isLoggedIn, isAdmin, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  let feedtype = await require("../model/FeedType").find();
  return res.render("pages/update-feedtype", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    feedtype,
    user: req.user, // Add user info for header
  });
});
router.get("/update-eggtype", isLoggedIn, isAdmin, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  let eggtype = await require("../model/eggType").find();
  return res.render("pages/update-eggtype", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    eggtype,
    user: req.user, // Add user info for header
  });
});
router.get("/update-staffpassword", isLoggedIn, isAdmin, async (req, res) => {
  let errMsg = req.flash("error");
  let successMsg = req.flash("success");
  let adminstatus = desideAdminStatus(req.user);
  let staff = await require("../model/Staff").find();
  return res.render("pages/update-staff-password", {
    adminstatus,
    successMsg,
    errMsg,
    hasErr: errMsg.length > 0,
    hasSuccess: successMsg.length > 0,
    staff,
    user: req.user, // Add user info for header
  });
});

router.post(
  "/updatestaff",
  isLoggedIn,
  isAdmin,
  managementControll.updateStaff
);
router.post(
  "/updatesupplier",
  isLoggedIn,
  isAdmin,
  managementControll.updateSupplier
);
router.post(
  "/updatecustomer",
  isLoggedIn,
  isAdmin,
  managementControll.updateCustomer
);
router.post(
  "/updatebirdpen",
  isLoggedIn,
  isAdmin,
  managementControll.updateBirdPen
);
router.post(
  "/updatefeedtype",
  isLoggedIn,
  isAdmin,
  managementControll.updateFeedType
);
router.post(
  "/updateeggtype",
  isLoggedIn,
  isAdmin,
  managementControll.updateEggType
);
router.post(
  "/updatestaffpassword",
  isLoggedIn,
  isAdmin,
  managementControll.updateStaffPassword
);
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
