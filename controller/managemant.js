const databaseConnect = require("../config/databaseconfig");
const managementService = require("../service/management");
const staffEntry = require("../entries/staff");
const supplierEntry = require("../entries/supplier");
const customerEntry = require("../entries/customer");
const birdIntake = require("../entries/bird-intake");
const feedtype = require("../entries/feedtype");
const feedDetails = require("../entries/feed-details");
const birdPen = require("../entries/bird-pen");
const birdRemoved = require("../entries/bird-removed");

const createStaff = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const {
      staff_no,
      name,
      level,
      address,
      account_no,
      bank,
      guarantor,
      password,
    } = req.body;
    const createdStaff = await managementService.createStaff(
      staff_no,
      name,
      level,
      address,
      account_no,
      bank,
      guarantor,
      password
    );
    if (createdStaff.name) {
      let message = "staff account created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/createstaff");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/createstaff");
    }
  } catch (err) {
    console.log(err.message);
    return res.json(err.message);
  }
};

const findStaffByStaffNo = async (req, res) => {
  try {
    const staffNo = req.params.staffno;
    const staffRepo = databaseConnect.getRepository(staffEntry);
    const foundStaff = await staffRepo.findOneBy({ staff_no: staffNo });
    if (!foundStaff) {
      return res.json("no staff found");
    }
    return res.json(foundStaff);
  } catch (err) {
    console.log(err.message);
    return res.json(err.message);
  }
};
const getAllStaff = async (req, res) => {
  try {
    const staffRepo = databaseConnect.getRepository(staffEntry);
    const allStaff = await staffRepo.find();
    return res.json(allStaff);
  } catch (err) {
    console.log(err.message);
    return res.json(err.message);
  }
};
const createSupplier = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { name, address, account_balance, account_no, bank, supplier_id } =
      req.body;
    const createdSupplier = await managementService.createSupplier(
      supplier_id,
      name,
      address,
      account_balance,
      account_no,
      bank
    );
    if (createdSupplier.name) {
      let message = "supplier account created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/createsupplier");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/createsupplier");
    }
  } catch (err) {
    console.log(err.message);
    return res.redirect("/management/createsupplier");
  }
};
const getAllSupplier = async (req, res) => {
  try {
    const supplierRepo = databaseConnect.getRepository(supplierEntry);
    const allSupplier = await supplierRepo.find();
    return res.json(allSupplier);
  } catch (err) {
    console.log(err.message);
    return res.json(err.message);
  }
};
const createCustomer = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { name, address, account_balance, account_no, bank } = req.body;
    const createdCustomer = await managementService.createCustomer(
      name,
      address,
      account_balance,
      account_no,
      bank
    );
    if (createdCustomer.name) {
      let message = "customer account created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/createcustomer");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/createcustomer");
    }
  } catch (err) {
    console.log(err.message);
    return res.redirect("/management/createcustomer");
  }
};
const getAllCustomer = async (req, res) => {
  try {
    const customerRepo = databaseConnect.getRepository(customerEntry);
    const allCustomer = await customerRepo.find();
    return res.json(allCustomer);
  } catch (err) {
    console.log(err.message);
    return res.json(err.message);
  }
};
const createBirdIntake = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const {
      type_select,
      qty,
      supplier_batch,
      type,
      date_taken,
      stock,
      supplier,
      pen,
      price,
      level,
    } = req.body;
    const user = req.user;
    const batch_code =
      type_select + "-" + qty + "-" + date_taken + "-" + supplier_batch;
    const cost = price * stock;
    const createdBirdIntake = await managementService.createBirdIntake(
      batch_code,
      type,
      date_taken,
      stock,
      supplier,
      pen,
      price,
      cost,
      level,
      user.name,
      user.staff_no
    );
    if (createdBirdIntake.batch_code) {
      let message = "Bird intake record  created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/birdintake");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/birdintake");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/birdintake");
  }
};
const getAllBirdInTake = async (req, res) => {
  try {
    const birdIntakeRepo = databaseConnect.getRepository(birdIntake);
    const allBirdIntakes = await birdIntakeRepo.find();
    return res.json(allBirdIntakes);
  } catch (err) {
    console.log(err.message);
    return res.json(err.message);
  }
};
const createFeedTypes = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { code, type, Disc } = req.body;
    const createdFeedType = await managementService.createFeedType(
      code,
      type,
      Disc
    );
    if (createdFeedType.Disc) {
      let message = "feed type created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/feedtype");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/feedtype");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/feedtype");
  }
};
const getAllFeedType = async (req, res) => {
  try {
    const feedTypeRepo = databaseConnect.getRepository(feedtype);
    const allFeedType = await feedTypeRepo.find();
    return res.json(allFeedType);
  } catch (err) {
    console.log(err.message);
    return res.json(err.message);
  }
};
const createFeedDetails = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { code, stock, reorder_l, supplier, unit, price } = req.body;
    // check if details already exist for update
    const feedDetailsRepo = databaseConnect.getRepository(feedDetails);
    const foundFeedDetails = await feedDetailsRepo.findOneBy({
      code: code,
      unit: unit,
    });
    if (foundFeedDetails) {
      const updatedFeedDetails = await managementService.updateFeedDetails(
        code,
        unit,
        stock,
        reorder_l,
        supplier,
        price
      );
      console.log("controller createdFeeds", updatedFeedDetails);
      if (updatedFeedDetails.code) {
        let message = "feed details updated successfuly";
        successMsg.push(message);
        req.flash("success", successMsg);
        return res.redirect("/management/feeddetails");
      } else {
        let message = "something went wrong try again later";
        errMsg.push(message);
        req.flash("error", errMsg);
        return res.redirect("/management/feeddetails");
      }
    }
    const createdFeedDetails = await managementService.createFeedDetails(
      code,
      stock,
      reorder_l,
      supplier,
      unit,
      price
    );
    if (createdFeedDetails.stock) {
      let message = "feed details created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/feeddetails");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/feeddetails");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/feeddetails");
  }
};
const getAllFeedDetails = async (req, res) => {
  try {
    const feedDetailsRepo = databaseConnect.getRepository(feedDetails);
    const allFeedDetails = await feedDetailsRepo.find();
    return res.json(allFeedDetails);
  } catch (err) {
    console.log(err.message);
    return res.json(err.message);
  }
};
const updateCustomer = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { oldname, name, address, account_balance, account_no, bank } =
      req.body;
    const updatedResult = await managementService.updateCustomer(
      oldname,
      name,
      address,
      account_balance,
      account_no,
      bank
    );
    if (updatedResult.status === "error") {
      errMsg.push(updatedResult.msg);
      req.flash("error", errMsg);
      return res.redirect("/management/updatecustomer");
    }
    if (updatedResult.name) {
      let message = "customer account updated successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/updatecustomer");
    }
    let message = "something went wrong try again later";
    errMsg.push(message);
    req.flash("error", errMsg);
    return res.redirect("/management/updatecustomer");
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/updatecustomer");
  }
};
const updateSupplier = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { supplier_id, name, address, account_balance, account_no, bank } =
      req.body;
    const updatedResult = await managementService.updateSupplier(
      supplier_id,
      name,
      address,
      account_balance,
      account_no,
      bank
    );
    if (updatedResult.status === "error") {
      errMsg.push(updatedResult.msg);
      req.flash("error", errMsg);
      return res.redirect("/management/updatesupplier");
    }
    if (updatedResult.name) {
      let message = "supplier account updated successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/updatesupplier");
    }
    let message = "something went wrong try again later";
    errMsg.push(message);
    req.flash("error", errMsg);
    return res.redirect("/management/updatesupplier");
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/updatesupplier");
  }
};
const updateStaff = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { staff_no, name, level, address, account_no, bank, guarantor } =
      req.body;
    const updatedResult = await managementService.updateStaff(
      staff_no,
      name,
      level,
      address,
      account_no,
      bank,
      guarantor
    );
    if (updatedResult.status === "error") {
      errMsg.push(updatedResult.msg);
      req.flash("error", errMsg);
      return res.redirect("/management/updatestaff");
    }
    if (updatedResult.name) {
      let message = "staff account updated successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/updatestaff");
    }
    let message = "something went wrong try again later";
    errMsg.push(message);
    req.flash("error", errMsg);
    return res.redirect("/management/updatestaff");
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/updatestaff");
  }
};
const createBirdPen = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { code, name, stock, cage_capacity, batch } = req.body;
    const date = new Date();
    //check if pen code exist so we can update instead
    const birdPenRepo = databaseConnect.getRepository(birdPen);
    const foundBirdPen = await birdPenRepo.findOneBy({ code });
    if (foundBirdPen) {
      //if birdpen found update instead
      const updatedBirdPen = await managementService.updateBirdPen(
        code,
        cage_capacity,
        stock,
        batch
      );
      if (updatedBirdPen.date) {
        let message = "Bird Pen updated successfuly";
        successMsg.push(message);
        req.flash("success", successMsg);
        return res.redirect("/management/birdpen");
      } else {
        let message = "something went wrong try again later";
        errMsg.push(message);
        req.flash("error", errMsg);
        return res.redirect("/management/birdpen");
      }
    }
    const createdBirdPen = await managementService.createBirdPen(
      code,
      name,
      date,
      stock,
      cage_capacity,
      batch
    );
    if (createdBirdPen.date) {
      let message = "Bird Pen created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/birdpen");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/birdpen");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/birdpen");
  }
};
const getAllBirdPen = async (req, res) => {
  try {
    const birdPenRepo = databaseConnect.getRepository(birdPen);
    const allBirdPen = await birdPenRepo.find();
    return res.json(allBirdPen);
  } catch (err) {
    console.log(err);
    return err.message;
  }
};
const createBirdRemoved = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { type_select, qty, type, date_taken, stock, pen, level } = req.body;
    const user = req.user;
    const batch_code = type_select + "-" + qty + "-" + date_taken;
    const createdBirdRemoved = await managementService.createBirdRemoved(
      batch_code,
      type,
      date_taken,
      stock,
      pen,
      level,
      user.name,
      user.staff_no
    );

    if (createdBirdRemoved.batch_code) {
      let message = "Bird removed record  created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/birdremoved");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/birdremoved");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/birdremoved");
  }
};
const getAllBirdRemoved = async (req, res) => {
  try {
    const birdRemovedRepo = databaseConnect.getRepository(birdRemoved);
    const allBirdRemoved = await birdRemovedRepo.find();
    return res.json(allBirdRemoved);
  } catch (err) {
    console.log(err);
    return err.message;
  }
};
module.exports = {
  createStaff,
  findStaffByStaffNo,
  getAllStaff,
  createSupplier,
  getAllSupplier,
  createCustomer,
  getAllCustomer,
  createBirdIntake,
  getAllBirdInTake,
  createFeedTypes,
  getAllFeedType,
  createFeedDetails,
  getAllFeedDetails,
  updateCustomer,
  updateSupplier,
  updateStaff,
  createBirdPen,
  getAllBirdPen,
  createBirdRemoved,
  getAllBirdRemoved,
};
