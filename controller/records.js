const managementService = require("../service/management");
const databaseConnect = require("../config/databaseconfig");
const suppliesRecord = require("../entries/supplies-record");
const salesRecord = require("../entries/sales-record");
const medicationRecord = require("../entries/medication-record");
const dailyProductionRecord = require("../entries/daily-production-record");
const feedDetails = require("../entries/feed-details");
const feedType = require("../entries/feedtype");
const birdPen = require("../entries/bird-pen");
const deletedDailyRecord = require("../entries/deleted-daily-record");

const createSuppliesRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { supplier, feedtype, price, quantity, remark, feed_unit } = req.body;
    const user = req.user;
    const amount = price * quantity;
    let date = new Date();
    const feedDetailsRepo = databaseConnect.getRepository(feedDetails);
    const foundFeedDetails = await feedDetailsRepo.findOneBy({
      code: feedtype,
      unit: feed_unit,
    });
    if (!foundFeedDetails) {
      let message = "no feed details found with this code and unit";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/record/supplies");
    }
    let stock_bf = foundFeedDetails.stock;
    let stock_cf = Number(foundFeedDetails.stock) + Number(quantity);
    const createdSupplies = await managementService.createSuppliesRecord(
      date,
      supplier,
      feedtype,
      feed_unit,
      stock_bf,
      price,
      quantity,
      amount,
      remark,
      stock_cf,
      user.name,
      user.staff_no
    );
    if (createdSupplies.date) {
      let message = "supplies record  created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/record/supplies");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/record/supplies");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/record/supplies");
  }
};
const getAllSuppliesRecord = async (req, res) => {
  try {
    const suppliesRecordRepo = databaseConnect.getRepository(suppliesRecord);
    const allSupplies = await suppliesRecordRepo.find();
    return res.json(allSupplies);
  } catch (err) {
    console.log(err);
    return res.json(err);
  }
};
const createSalesRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { customer, egg_size, price, no_of_crate, remark } = req.body;
    const user = req.user;
    const date = new Date();
    const amount = price * no_of_crate;
    const createdSales = await managementService.createSalesRecord(
      date,
      customer,
      egg_size,
      price,
      no_of_crate,
      amount,
      remark,
      user.name,
      user.staff_no
    );
    if (createdSales.date) {
      let message = "sales record  created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/record/sales");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/record/sales");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/record/sales");
  }
};
const getAllSalesRecord = async (req, res) => {
  try {
    const salesRecordRepo = databaseConnect.getRepository(salesRecord);
    const allSalesRecord = await salesRecordRepo.find();
    return res.json(allSalesRecord);
  } catch (err) {
    console.log(err);
    return err.message;
  }
};
const createMedicationRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { pen, medication_desc, drug, supplier, quantity, price } = req.body;
    const birdPenRepo = databaseConnect.getRepository(birdPen);
    const foundPen = await birdPenRepo.findOneBy({ name: pen });
    const stock_code = foundPen.stock;
    const amount = price * quantity;
    const date = new Date();
    const createdMedication = await managementService.createMedicationRecord(
      pen,
      date,
      stock_code,
      medication_desc,
      drug,
      supplier,
      quantity,
      price,
      amount
    );
    if (createdMedication.date) {
      let message = "medication record  created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/record/medication");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/record/medication");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/record/medication");
  }
};
const getAllMedicationRecord = async (req, res) => {
  try {
    const medicationRecordRepo =
      databaseConnect.getRepository(medicationRecord);
    const allMedicationRecord = await medicationRecordRepo.find();
    return res.json(allMedicationRecord);
  } catch (err) {
    console.log(err);
    return res.json(err.message);
  }
};
const createDailyProductionRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const {
      pen,
      mortality,
      feed_code,
      feed_unit,
      feed_qty,
      big_Eggs,
      unsorted_Eggs,
      small,
      egg_Pieces,
      egg_price,
    } = req.body;
    const feedDetailsRepo = databaseConnect.getRepository(feedDetails);
    const foundFeedDetails = await feedDetailsRepo.findOneBy({
      code: feed_code,
      unit: feed_unit,
    });
    let price = foundFeedDetails.price;
    const totalAmt = Number(feed_qty) * Number(price);
    const total_crates =
      Number(big_Eggs) + Number(unsorted_Eggs) + Number(small);
    let date = new Date();
    const prod_percent = () => {
      let result = 0;
      let sales = Number(total_crates) * Number(egg_price);
      console.log("sales:", sales);
      let profit = Number(sales) - Number(totalAmt);
      console.log("profit:", profit);
      let rev = profit / Number(totalAmt);
      console.log("rev:", rev);
      result = rev * 100;
      return result;
    };
    // check if no of bag taken is up to no of bag in stock
    if (!foundFeedDetails.code) {
      let message = "no feed found with this code and unit";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/record/dailyproduction");
    }
    console.log("foundFeed stock:", foundFeedDetails.stock);
    if (Number(feed_qty) > foundFeedDetails.stock) {
      console.log("get here 001");
      let message = "the feed avalable is not up to the feed inputed";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/record/dailyproduction");
    }
    //check if todays record already exist
    const dailyproductionRecordRepo = databaseConnect.getRepository(
      dailyProductionRecord
    );
    const foundRecord = await dailyproductionRecordRepo.findOneBy({
      date: date,
      pen: pen,
    });
    if (foundRecord) {
      let message =
        "dailyproduction record already created for this pen today if to made a mistake delete the existing one";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/record/dailyproduction");
    }
    //else create record
    const createdDailyProductionRecord =
      await managementService.createDailyProductionRecord(
        pen,
        date,
        mortality,
        feed_code,
        feed_unit,
        feed_qty,
        price,
        totalAmt,
        big_Eggs,
        unsorted_Eggs,
        small,
        total_crates,
        egg_Pieces,
        prod_percent()
      );
    if (createdDailyProductionRecord.date) {
      let message = "daily production record  created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/record/dailyproduction");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/record/dailyproduction");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/record/dailyproduction");
  }
};
const getAllProductionRecord = async (req, res) => {
  try {
    const dailyProductionRecordRepo = databaseConnect.getRepository(
      dailyProductionRecord
    );
    const AllProductionRecord = await dailyProductionRecordRepo.find();
    return res.json(AllProductionRecord);
  } catch (err) {
    console.log(err);
    return res.json(err.message);
  }
};
const deleteDailyProduction = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { date, pen } = req.body;
    const staff = req.user;
    const dailyProductionRecordRepo = databaseConnect.getRepository(
      dailyProductionRecord
    );
    const foundRecord = await dailyProductionRecordRepo.findOneBy({
      date: date,
      pen: pen,
    });
    const deletedRecord = await dailyProductionRecordRepo.delete({
      date: date,
      pen: pen,
    });
    if (deletedRecord.affected) {
      await managementService.createDeletedDailyRecord(foundRecord, staff);
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/homepage");
    } else {
      let message = "no record with this date and pen found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/homepage");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/homepage");
  }
};
const deleteMedicationRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { date, pen } = req.body;
    const medicationRecordRepo =
      databaseConnect.getRepository(medicationRecord);
    const deletedRecord = await medicationRecordRepo.delete({
      date: date,
      pen: pen,
    });
    if (deletedRecord.affected) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/homepage");
    } else {
      let message = "no record with this date found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/homepage");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/homepage");
  }
};
const deleteSuppliesRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { date, pen } = req.body;
    const suppliesRecordRepo = databaseConnect.getRepository(suppliesRecord);
    const deletedRecord = await suppliesRecordRepo.delete({
      date: date,
      pen: pen,
    });
    if (deletedRecord.affected) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/homepage");
    } else {
      let message = "no record with this date found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/homepage");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/homepage");
  }
};
const deleteSalesRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { date, pen } = req.body;
    const salesRecordRepo = databaseConnect.getRepository(salesRecord);
    const deletedRecord = await salesRecordRepo.delete({
      date: date,
      pen: pen,
    });
    if (deletedRecord.affected) {
      let message = "record deleted successfuly !!";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/homepage");
    } else {
      let message = "no record with this date found";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/homepage");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/homepage");
  }
};
const getAllDeletedDailyProductionRecords = async (req, res) => {
  try {
    const deletedDailyRecordRepo =
      databaseConnect.getRepository(deletedDailyRecord);
    const allRecords = await deletedDailyRecordRepo.find();
    return res.json(allRecords);
  } catch (err) {
    console.log(err);
    return res.json(err.message);
  }
};
module.exports = {
  createSuppliesRecord,
  getAllSuppliesRecord,
  createSalesRecord,
  getAllSalesRecord,
  createMedicationRecord,
  getAllMedicationRecord,
  createDailyProductionRecord,
  getAllProductionRecord,
  deleteDailyProduction,
  deleteMedicationRecord,
  deleteSuppliesRecord,
  deleteSalesRecord,
  getAllDeletedDailyProductionRecords,
};
