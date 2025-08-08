const BirdIntake = require("../model/BirdIntake");
const BirdPen = require("../model/BirdPen");
const Staff = require("../model/Staff");
const Supplier = require("../model/Supplier");
const Customer = require("../model/Customer");
const FeedType = require("../model/FeedType");
const FeedDetails = require("../model/FeedDetails");
const BirdRemoved = require("../model/BirdRemoved");
const DailyProductionRecord = require("../model/DailyProductionRecord");
const MedicationRecord = require("../model/MedicationRecord");
const SalesRecord = require("../model/SalesRecord");
const SuppliesRecord = require("../model/SuppliesRecord");
const EggType = require("../model/eggType");

const deleteBirdIntake = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await BirdIntake.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/view-birdintake");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/view-birdintake");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/view-birdintake");
  }
};

const deleteBirdPen = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await BirdPen.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/view-birdpen");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/view-birdpen");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/view-birdpen");
  }
};

const deleteBirdRemove = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await BirdRemoved.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/view-birdremove");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/view-birdremove");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/view-birdremove");
  }
};
const deleteFeedType = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await FeedType.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/view-feedtype");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/view-feedtype");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/view-feedtype");
  }
};

const deleteFeedDetails = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await FeedDetails.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/view-feeddetails");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/view-feeddetails");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/view-feeddetails");
  }
};
const deleteCustomer = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await Customer.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/view-customer");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/view-customer");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/view-customer");
  }
};
const deleteStaff = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await Staff.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/view-staff");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/view-staff");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/view-staff");
  }
};
const deleteSupplier = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await Supplier.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/view-supplier");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/view-supplier");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/view-supplier");
  }
};
const deleteDailyProductionRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await DailyProductionRecord.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/report/view-dailyproduction");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/report/view-dailyproduction");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/report/view-dailyproduction");
  }
};
const deleteMedicationRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await MedicationRecord.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/report/view-medication");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/report/view-medication");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/report/view-medication");
  }
};
const deleteSalesRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await SalesRecord.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/report/view-sales");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/report/view-sales");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/report/view-sales");
  }
};
const deleteSuppliesRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await SuppliesRecord.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/report/view-supplies");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/report/view-supplies");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/report/view-supplies");
  }
};
const deleteEggType = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { id } = req.params;
    const deletedRecord = await EggType.deleteOne({
      _id: id,
    });
    if (deletedRecord.deletedCount > 0) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/view-eggtype");
    } else {
      let message = "no record with this id found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/view-eggtype");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/view-eggtype");
  }
};
module.exports = {
  deleteBirdIntake,
  deleteBirdPen,
  deleteBirdRemove,
  deleteFeedType,
  deleteFeedDetails,
  deleteCustomer,
  deleteStaff,
  deleteSupplier,
  deleteDailyProductionRecord,
  deleteMedicationRecord,
  deleteSalesRecord,
  deleteSuppliesRecord,
  deleteEggType,
};
