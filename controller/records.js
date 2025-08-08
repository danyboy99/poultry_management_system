const managementService = require("../service/management");
const SuppliesRecord = require("../model/SuppliesRecord");
const SalesRecord = require("../model/SalesRecord");
const MedicationRecord = require("../model/MedicationRecord");
const DailyProductionRecord = require("../model/DailyProductionRecord");
const FeedDetails = require("../model/FeedDetails");
const FeedType = require("../model/FeedType");
const BirdPen = require("../model/BirdPen");
const DeletedDailyRecord = require("../model/DeletedDailyRecord");
const Customer = require("../model/Customer");
const Supplier = require("../model/Supplier");

const createSuppliesRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const {
      supplier,
      feed_type,
      price,
      quantity,
      remark,
      feed_unit,
      stock_bf,
      stock_cf,
      amount_paid,
    } = req.body;
    console.log("req.body:", req.body);
    const user = req.user;
    const amount = price * quantity;
    let date = new Date();
    console.log("feed code we got:", feed_type);
    const foundFeedDetails = await FeedDetails.findOne({
      code: feed_type,
    });
    console.log("feedDetails result:", foundFeedDetails);
    if (!foundFeedDetails) {
      let message = "no feed details found with this code and unit";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/create-suppliesrecord");
    }
    const createdSupplies = await managementService.createSuppliesRecord(
      date,
      supplier,
      feed_type,
      feed_unit,
      stock_bf,
      price,
      quantity,
      amount,
      remark,
      stock_cf,
      amount_paid,
      user.name,
      user.staff_no
    );
    if (createdSupplies.date) {
      let message = "supplies record  created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/create-suppliesrecord");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/create-suppliesrecord");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/create-suppliesrecord");
  }
};

const getAllSuppliesRecord = async (req, res) => {
  try {
    const allSupplies = await SuppliesRecord.find();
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
    const getEggProduction = (data) => {
      const eggProduction = {};

      for (const key in data) {
        const match = key.match(/^egg_production\[(\d+)\]\[(.+)\]$/);
        if (match) {
          const index = match[1];
          const field = match[2];
          if (!eggProduction[index]) {
            eggProduction[index] = {};
          }
          eggProduction[index][field] = data[key];
        }
      }
      return Object.values(eggProduction);
    };
    const { customer, remark, date, amount_paid, total_crate, total_price } =
      req.body;
    const egg_production = getEggProduction(req.body);
    const user = req.user;
    const createdSales = await managementService.createSalesRecord(
      new Date(date),
      customer,
      egg_production,
      amount_paid,
      total_crate,
      total_price,
      remark,
      user.name,
      user.staff_no
    );
    if (createdSales.date) {
      let message = "sales record  created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/create-salesrecord");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/create-salesrecord");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/create-salesrecord");
  }
};

const getAllSalesRecord = async (req, res) => {
  try {
    const allSalesRecord = await SalesRecord.find();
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
    const {
      pen,
      medication_desc,
      drug,
      supplier,
      quantity,
      price,
      amount_paid,
    } = req.body;
    const foundPen = await BirdPen.findOne({ code: pen });
    const stock_code = foundPen.stock;
    const amount = price * quantity;
    const date = new Date();
    const User = req.user;
    const createdMedication = await managementService.createMedicationRecord(
      pen,
      date,
      stock_code,
      medication_desc,
      drug,
      supplier,
      quantity,
      price,
      amount,
      amount_paid,
      User.name
    );
    if (createdMedication.date) {
      let message = "medication record  created successfuly";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/create-medicationrecord");
    } else {
      let message = "something went wrong try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/create-medicationrecord");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/create-medicationrecord");
  }
};

const getAllMedicationRecord = async (req, res) => {
  try {
    const allMedicationRecord = await MedicationRecord.find();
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
    const getEggProduction = (data) => {
      const eggProduction = {};

      for (const key in data) {
        const match = key.match(/^egg_production\[(\d+)\]\[(.+)\]$/);
        if (match) {
          const index = match[1];
          const field = match[2];
          if (!eggProduction[index]) {
            eggProduction[index] = {};
          }
          eggProduction[index][field] = data[key];
        }
      }
      return Object.values(eggProduction);
    };
    const {
      pen,
      mortality,
      feed_code,
      feed_qty,
      total_egg_crate,
      total_egg_price,
      prod_percent,
      date,
      feed_unit,
    } = req.body;
    const egg_production = getEggProduction(req.body);
    const user = req.user;
    console.log(
      "egg_production:",
      egg_production,
      "and the req.body:",
      req.body
    );
    // check if record for the day already exist
    const foundRecord = await DailyProductionRecord.findOne({
      date: new Date(date),
      pen: pen,
    });
    if (foundRecord) {
      let message =
        "Daily production record already created for this pen today. Delete the existing one if you made a mistake.";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/create-dailyproductionrecord");
    }
    const createdRecord = await managementService.createDailyProductionRecord(
      pen,
      new Date(date),
      mortality,
      feed_code,
      feed_unit,
      feed_qty,
      egg_production,
      total_egg_crate,
      total_egg_price,
      prod_percent,
      user.name,
      user.staff_no
    );
    if (createdRecord._id) {
      let message = "Daily production record created successfully";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/management/create-dailyproductionrecord");
    } else {
      let message = "Something went wrong, try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/management/create-dailyproductionrecord");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/management/create-dailyproductionrecord");
  }
};

const getAllProductionRecord = async (req, res) => {
  try {
    const AllProductionRecord = await DailyProductionRecord.find();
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
    const foundRecord = await DailyProductionRecord.findOne({
      date: date,
      pen: pen,
    });
    const deletedRecord = await DailyProductionRecord.deleteOne({
      date: date,
      pen: pen,
    });
    if (deletedRecord.deletedCount > 0) {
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
    const deletedRecord = await MedicationRecord.deleteOne({
      date: date,
      pen: pen,
    });
    if (deletedRecord.deletedCount > 0) {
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
    const deletedRecord = await SuppliesRecord.deleteOne({
      date: date,
      pen: pen,
    });
    if (deletedRecord.deletedCount > 0) {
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
    const deletedRecord = await SalesRecord.deleteOne({
      date: date,
      pen: pen,
    });
    if (deletedRecord.deletedCount > 0) {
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
    const allRecords = await DeletedDailyRecord.find();
    return res.json(allRecords);
  } catch (err) {
    console.log(err);
    return res.json(err.message);
  }
};

// New controller functions for the new record creation pages
const createNewDailyProductionRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const {
      pen,
      mortality,
      feed_code,
      feed_qty,
      feed_unit,
      egg_production,
      date,
    } = req.body;

    const user = req.user; // Get attendant info from logged-in user

    // Get current bird stock to calculate production percentage
    const foundBirdPen = await BirdPen.findOne({ code: pen });
    if (!foundBirdPen) {
      let message = "No bird pen found with this code";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-dailyproductionrecord");
    }

    // Check if feed is available
    const foundFeedDetails = await FeedDetails.findOne({
      code: feed_code,
      unit: feed_unit,
    });
    if (!foundFeedDetails) {
      let message = "No feed found with this code and unit";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-dailyproductionrecord");
    }

    if (Number(feed_qty) > foundFeedDetails.stock) {
      let message =
        "The feed available is not enough for the quantity requested";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-dailyproductionrecord");
    }

    // Check if today's record already exists
    const foundRecord = await DailyProductionRecord.findOne({
      date: new Date(date),
      pen: pen,
    });
    if (foundRecord) {
      let message =
        "Daily production record already created for this pen today. Delete the existing one if you made a mistake.";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-dailyproductionrecord");
    }

    // Process egg production data
    let processedEggProduction = [];
    let totalEggCrate = 0;
    let totalEggPrice = 0;

    if (Array.isArray(egg_production)) {
      processedEggProduction = egg_production
        .filter((egg) => egg.egg_crate && parseFloat(egg.egg_crate) > 0)
        .map((egg) => {
          totalEggCrate += parseFloat(egg.egg_crate);
          totalEggPrice +=
            parseFloat(egg.egg_crate) * parseFloat(egg.egg_sales_price);
          return {
            eggtype: egg.eggtype,
            egg_crate: parseFloat(egg.egg_crate),
            egg_production_price: parseFloat(egg.egg_production_price),
            egg_sales_price: parseFloat(egg.egg_sales_price),
          };
        });
    }

    // Calculate production percentage
    const initialBirds = Number(foundBirdPen.stock);
    const eggsPerCrate = 30;
    const totalEggsProduced = totalEggCrate * eggsPerCrate;
    const productionPercentage =
      initialBirds > 0
        ? Math.min((totalEggsProduced / initialBirds) * 100, 100)
        : 0;

    const createdRecord = await managementService.createDailyProductionRecord(
      pen,
      new Date(date),
      mortality,
      feed_code,
      feed_unit,
      feed_qty,
      processedEggProduction,
      totalEggCrate,
      totalEggPrice,
      Math.round(productionPercentage * 100) / 100,
      user.name,
      user.staff_no
    );

    if (createdRecord._id) {
      let message = "Daily production record created successfully";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/records/create-dailyproductionrecord");
    } else {
      let message = "Something went wrong, try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-dailyproductionrecord");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/records/create-dailyproductionrecord");
  }
};

const createNewSalesRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { customer, egg_production, remark, date } = req.body;

    const user = req.user; // Get staff info from logged-in user

    // Check if customer exists
    const foundCustomer = await Customer.findOne({ name: customer });
    if (!foundCustomer) {
      let message =
        "Customer not found. Please ensure the customer is registered.";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-salesrecord");
    }

    // Process egg production data
    let processedEggProduction = [];
    let totalCrate = 0;
    let totalPrice = 0;

    if (Array.isArray(egg_production)) {
      processedEggProduction = egg_production
        .filter((egg) => egg.egg_crate && parseFloat(egg.egg_crate) > 0)
        .map((egg) => {
          totalCrate += parseFloat(egg.egg_crate);
          totalPrice +=
            parseFloat(egg.egg_crate) * parseFloat(egg.egg_sales_price);
          return {
            eggtype: egg.eggtype,
            egg_crate: parseFloat(egg.egg_crate),
            egg_production_price: parseFloat(egg.egg_production_price),
            egg_sales_price: parseFloat(egg.egg_sales_price),
          };
        });
    }

    const createdRecord = await managementService.createSalesRecord(
      new Date(date),
      customer,
      processedEggProduction,
      totalCrate,
      totalPrice,
      remark,
      user.name,
      user.staff_no
    );

    if (createdRecord._id) {
      // Update customer account balance (negative means customer owes money)
      foundCustomer.account_balance =
        (foundCustomer.account_balance || 0) - totalPrice;
      await foundCustomer.save();

      let message =
        "Sales record created successfully and customer account updated";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/records/create-salesrecord");
    } else {
      let message = "Something went wrong, try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-salesrecord");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/records/create-salesrecord");
  }
};

const createNewSuppliesRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { supplier, feed_type, feed_unit, quantity, price, remark, date } =
      req.body;

    const user = req.user; // Get staff info from logged-in user
    const amount = parseFloat(price) * parseFloat(quantity);

    // Check if supplier exists
    const foundSupplier = await Supplier.findOne({ name: supplier });
    if (!foundSupplier) {
      let message =
        "Supplier not found. Please ensure the supplier is registered.";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-suppliesrecord");
    }

    // Get current stock
    const foundFeedDetails = await FeedDetails.findOne({
      code: feed_type,
      unit: feed_unit,
    });
    if (!foundFeedDetails) {
      let message = "No feed details found with this code and unit";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-suppliesrecord");
    }

    const stock_bf = foundFeedDetails.stock;
    const stock_cf = Number(foundFeedDetails.stock) + Number(quantity);

    const createdRecord = await managementService.createSuppliesRecord(
      new Date(date),
      supplier,
      feed_type,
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

    if (createdRecord._id) {
      // Update supplier account balance (positive means we owe supplier money)
      foundSupplier.account_balance =
        (foundSupplier.account_balance || 0) + amount;
      await foundSupplier.save();

      let message =
        "Supplies record created successfully and supplier account updated";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/records/create-suppliesrecord");
    } else {
      let message = "Something went wrong, try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-suppliesrecord");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/records/create-suppliesrecord");
  }
};

const createNewMedicationRecord = async (req, res) => {
  let errMsg = [];
  let successMsg = [];
  try {
    const { pen, medication_desc, drug, supplier, quantity, price, date } =
      req.body;

    // Get current bird stock
    const foundPen = await BirdPen.findOne({ code: pen });
    if (!foundPen) {
      let message = "No bird pen found with this code";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-medicationrecord");
    }

    const stock_code = foundPen.stock;
    const amount = parseFloat(price) * parseFloat(quantity);

    const createdRecord = await managementService.createMedicationRecord(
      pen,
      new Date(date),
      stock_code,
      medication_desc,
      drug,
      supplier,
      quantity,
      price,
      amount
    );

    if (createdRecord._id) {
      let message = "Medication record created successfully";
      successMsg.push(message);
      req.flash("success", successMsg);
      return res.redirect("/records/create-medicationrecord");
    } else {
      let message = "Something went wrong, try again later";
      errMsg.push(message);
      req.flash("error", errMsg);
      return res.redirect("/records/create-medicationrecord");
    }
  } catch (err) {
    console.log(err.message);
    errMsg.push(err.message);
    req.flash("error", errMsg);
    return res.redirect("/records/create-medicationrecord");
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
  // New controller functions
  createNewDailyProductionRecord,
  createNewSalesRecord,
  createNewSuppliesRecord,
  createNewMedicationRecord,
};
