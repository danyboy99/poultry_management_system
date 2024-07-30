const databaseConnect = require("../config/databaseconfig");
const Staff = require("../entries/staff");
const Supplier = require("../entries/supplier");
const Customer = require("../entries/customer");
const birdInTake = require("../entries/bird-intake");
const feedDetails = require("../entries/feed-details");
const dailyProductionRecord = require("../entries/daily-production-record");
const medicationRecord = require("../entries/medication-record");
const salesRecord = require("../entries/sales-record");
const suppliesRecord = require("../entries/supplies-record");
const argon = require("argon2");
const feedtype = require("../entries/feedtype");
const birdPen = require("../entries/bird-pen");
const birdRemoved = require("../entries/bird-removed");
const deletedDailyRecord = require("../entries/deleted-daily-record");

const createStaff = async (
  staff_no,
  name,
  level,
  address,
  account_no,
  bank,
  guarantor,
  password
) => {
  try {
    const staffRepo = databaseConnect.getRepository(Staff);

    let hashPassword = await argon.hash(password);

    const createdStaff = staffRepo.create({
      staff_no,
      name,
      level,
      address,
      account_no,
      bank,
      guarantor,
      password: hashPassword,
    });

    const result = await staffRepo.save(createdStaff);
    return result;
  } catch (err) {
    return err;
  }
};
const createSupplier = async (
  supplier_id,
  name,
  address,
  account_balance,
  account_no,
  bank
) => {
  try {
    const supplierRepo = databaseConnect.getRepository(Supplier);
    const createdSupplier = supplierRepo.create({
      supplier_id,
      name,
      address,
      account_balance,
      account_no,
      bank,
    });
    const result = await supplierRepo.save(createdSupplier);
    return result;
  } catch (err) {
    return err;
  }
};
const createCustomer = async (
  name,
  address,
  account_balance,
  account_no,
  bank
) => {
  try {
    const customerRepo = databaseConnect.getRepository(Customer);
    const customer_id = "cus" + Math.floor(Math.random() * 1000000000 + 1);
    const createdCustomer = customerRepo.create({
      customer_id,
      name,
      address,
      account_balance,
      account_no,
      bank,
    });

    const result = await customerRepo.save(createdCustomer);
    return result;
  } catch (err) {
    return err;
  }
};
const createBirdIntake = async (
  batch_code,
  type,
  date_taken,
  no_of_bird,
  supplier,
  pen,
  price,
  cost,
  level,
  attenedant_name,
  attenedant_staff_no
) => {
  try {
    const birdIntakeRepo = databaseConnect.getRepository(birdInTake);
    const createdBirdIntake = birdIntakeRepo.create({
      batch_code,
      type,
      date_taken,
      no_of_bird,
      supplier,
      pen,
      price,
      cost,
      level,
      attenedant_name,
      attenedant_staff_no,
    });
    //add to stock in bed pen
    const birdPenRepo = databaseConnect.getRepository(birdPen);
    const foundPen = await birdPenRepo.findOneBy({ name: pen });
    let newStock = Number(foundPen.stock) + Number(no_of_bird);
    let changes = {
      stock: newStock,
    };
    birdPenRepo.merge(foundPen, changes);
    await birdPenRepo.save(foundPen);
    const result = await birdIntakeRepo.save(createdBirdIntake);
    return result;
  } catch (err) {
    console.log(err);
    return err;
  }
};

const createFeedDetails = async (
  code,
  stock,
  reorder_L,
  supplier,
  unit,
  price
) => {
  try {
    const feedDetailsRepo = databaseConnect.getRepository(feedDetails);
    const createdFeedDetails = feedDetailsRepo.create({
      code,
      stock,
      reorder_L,
      supplier,
      unit,
      price,
    });
    const result = await feedDetailsRepo.save(createdFeedDetails);
    return result;
  } catch (err) {
    console.log(err);
    return err;
  }
};
const createDailyProductionRecord = async (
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
  prod_percent
) => {
  try {
    const dailyProductionRecordRepo = databaseConnect.getRepository(
      dailyProductionRecord
    );
    const birdPenRepo = databaseConnect.getRepository(birdPen);
    const foundBirdPen = await birdPenRepo.findOneBy({ name: pen });
    let stock_code = Number(foundBirdPen.stock) - Number(mortality);
    const createdDailyProductionRecord = dailyProductionRecordRepo.create({
      pen,
      date,
      stock_code: stock_code,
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
      prod_percent,
    });

    const result = await dailyProductionRecordRepo.save(
      createdDailyProductionRecord
    );
    if (mortality > 0) {
      const birdPenRepo = databaseConnect.getRepository(birdPen);
      const foundBirdPen = await birdPenRepo.findOneBy({ name: pen });
      let newStock = Number(foundBirdPen.stock) - Number(mortality);
      let changes = {
        stock: newStock,
      };
      birdPenRepo.merge(foundBirdPen, changes);
      await birdPenRepo.save(foundBirdPen);
    }
    if (feed_qty > 0) {
      const feedDetailsRepo = databaseConnect.getRepository(feedDetails);
      const foundFeedDetails = await feedDetailsRepo.findOneBy({
        code: feed_code,
        unit: feed_unit,
      });
      let newStock = Number(foundFeedDetails.stock) - Number(feed_qty);
      let changes = {
        stock: newStock,
      };
      feedDetailsRepo.merge(foundFeedDetails, changes);
      await feedDetailsRepo.save(foundFeedDetails);
    }
    return result;
  } catch (err) {
    console.log(err);
    return err;
  }
};
const createMedicationRecord = async (
  pen,
  date,
  stock_code,
  medication_desc,
  drug,
  supplier,
  quantity,
  price,
  amount
) => {
  try {
    const medicationRecordRepo =
      databaseConnect.getRepository(medicationRecord);
    const createdMedication = medicationRecordRepo.create({
      pen,
      date,
      stock_code,
      medication_desc,
      drug,
      supplier,
      quantity,
      price,
      amount,
    });
    const result = await medicationRecordRepo.save(createdMedication);
    return result;
  } catch (err) {
    console.log(err);
    return err;
  }
};
const createSalesRecord = async (
  date,
  customer,
  egg_size,
  price,
  no_of_crate,
  amount,
  remark,
  staff_name,
  staff_no
) => {
  try {
    const salesRecordRepo = databaseConnect.getRepository(salesRecord);
    const createdSales = salesRecordRepo.create({
      date,
      customer,
      egg_size,
      price,
      no_of_crate,
      amount,
      remark,
      staff_name,
      staff_no,
    });
    const result = await salesRecordRepo.save(createdSales);
    return result;
  } catch (err) {
    console.log(err);
    return err;
  }
};
const createSuppliesRecord = async (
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
  staff_name,
  staff_no
) => {
  try {
    const suppliesRecordRepo = databaseConnect.getRepository(suppliesRecord);
    const createdSupplies = suppliesRecordRepo.create({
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
      staff_name,
      staff_no,
    });
    const result = await suppliesRecordRepo.save(createdSupplies);
    // increase the stock in feed details record
    const feedDetailsRepo = databaseConnect.getRepository(feedDetails);
    const foundFeedDetails = await feedDetailsRepo.findOneBy({
      code: feed_type,
      unit: feed_unit,
    });
    let newStock = Number(foundFeedDetails.stock) + Number(quantity);
    let changes = {
      stock: newStock,
    };
    feedDetailsRepo.merge(foundFeedDetails, changes);
    await feedDetailsRepo.save(foundFeedDetails);
    return result;
  } catch (err) {
    console.log(err);
    return err;
  }
};
const createFeedType = async (code, type, Disc) => {
  try {
    const feedTypeRepo = databaseConnect.getRepository(feedtype);
    const createdFeedType = feedTypeRepo.create({
      code,
      type,
      Disc,
    });
    const result = await feedTypeRepo.save(createdFeedType);
    return result;
  } catch (err) {
    console.log(err);
    return err;
  }
};
const updateCustomer = async (
  oldname,
  name,
  address,
  account_balance,
  account_no,
  bank
) => {
  try {
    const customerRepo = databaseConnect.getRepository(Customer);
    const foundCustomer = await customerRepo.findOneBy({ name: oldname });
    let changes = {
      name,
      address,
      account_balance,
      account_no,
      bank,
    };
    if (foundCustomer) {
      customerRepo.merge(foundCustomer, changes);
      const result = customerRepo.save(foundCustomer);
      return result;
    } else {
      return {
        status: "error",
        msg: "no customer with this name",
      };
    }
  } catch (err) {
    console.log(err);
    return err;
  }
};
const updateSupplier = async (
  supplier_id,
  name,
  address,
  account_balance,
  account_no,
  bank
) => {
  try {
    const supplierRepo = databaseConnect.getRepository(Supplier);
    const foundSupplier = await supplierRepo.findOneBy({ supplier_id });
    let changes = {
      name,
      address,
      account_balance,
      account_no,
      bank,
    };
    if (foundSupplier) {
      supplierRepo.merge(foundSupplier, changes);
      const result = await supplierRepo.save(foundSupplier);
      return result;
    } else {
      return {
        status: "error",
        msg: "no supplier with this id",
      };
    }
  } catch (err) {
    console.log(err);
    return err;
  }
};
const updateStaff = async (
  staff_no,
  name,
  level,
  address,
  account_no,
  bank,
  guarantor
) => {
  try {
    const staffRepo = databaseConnect.getRepository(Staff);
    const foundStaff = await staffRepo.findOneBy({ staff_no });
    let changes = {
      name,
      level,
      address,
      account_no,
      bank,
      guarantor,
    };
    if (foundStaff) {
      staffRepo.merge(foundStaff, changes);
      const result = await staffRepo.save(foundStaff);
      return result;
    } else {
      return {
        status: "error",
        msg: "no staff with this staff no",
      };
    }
  } catch (err) {
    console.log(err);
    return err;
  }
};
const createBirdPen = async (code, name, date, stock, cage_capacity, batch) => {
  try {
    const birdPenRepo = databaseConnect.getRepository(birdPen);
    const createdBirdPen = birdPenRepo.create({
      code,
      name,
      date,
      stock,
      cage_capacity,
      batch,
    });
    const result = await birdPenRepo.save(createdBirdPen);
    return result;
  } catch (err) {
    console.log(err);
    return err.message;
  }
};
const updateBirdPen = async (code, cage_capacity, stock, batch) => {
  try {
    const birdPenRepo = databaseConnect.getRepository(birdPen);
    const foundBirdPen = await birdPenRepo.findOneBy({ code });
    if (!foundBirdPen) {
      return "no birdpen found with this code";
    }
    let changes = {
      cage_capacity,
      stock,
      batch,
    };
    birdPenRepo.merge(foundBirdPen, changes);
    const result = await birdPenRepo.save(foundBirdPen);
    return result;
  } catch (err) {
    console.log(err);
    return err.message;
  }
};
const createBirdRemoved = async (
  batch_code,
  type,
  date_taken,
  no_of_bird,
  pen,
  level,
  attenedant_name,
  attenedant_staff_no
) => {
  try {
    const birdRemovedRepo = databaseConnect.getRepository(birdRemoved);
    const createdBirdRemoved = birdRemovedRepo.create({
      batch_code,
      type,
      date_taken,
      no_of_bird,
      pen,
      level,
      attenedant_name,
      attenedant_staff_no,
    });
    const result = await birdRemovedRepo.save(createdBirdRemoved);
    //deduct from the inputed pen in birdpen records
    const birdPenRepo = databaseConnect.getRepository(birdPen);
    const foundBirdPen = await birdPenRepo.findOneBy({ name: pen });
    console.log("found pen:", foundBirdPen);
    let newStock = Number(foundBirdPen.stock) - Number(no_of_bird);
    let changes = {
      stock: newStock,
    };
    console.log("changes:", changes);
    const updatedBirdPen = birdPenRepo.merge(foundBirdPen, changes);
    await birdPenRepo.save(foundBirdPen);
    return result;
  } catch (err) {
    console.log(err);
    return err.message;
  }
};
const updateFeedDetails = async (
  code,
  unit,
  stock,
  reorder_l,
  supplier,
  price
) => {
  try {
    const feedDetailsRepo = databaseConnect.getRepository(feedDetails);
    const foundFeedDetails = await feedDetailsRepo.findOneBy({
      code: code,
      unit: unit,
    });
    let changes = {
      stock: stock,
      reorder_l,
      supplier,
      price,
    };
    feedDetailsRepo.merge(foundFeedDetails, changes);
    const result = await feedDetailsRepo.save(foundFeedDetails);
    return result;
  } catch (err) {
    console.log(err);
    return err.message;
  }
};
const createDeletedDailyRecord = async (dailyproduction, staff) => {
  try {
    const deletedDailyRecordRepo =
      databaseConnect.getRepository(deletedDailyRecord);
    const createdDeletedDailyRecord = deletedDailyRecordRepo.create({
      pen: dailyproduction.pen,
      date: dailyproduction.date,
      stock_code: dailyproduction.stock_code,
      mortality: dailyproduction.mortality,
      feed_code: dailyproduction.feed_code,
      feed_unit: dailyproduction.feed_unit,
      feed_qty: dailyproduction.feed_qty,
      price: dailyproduction.price,
      totalAmt: dailyproduction.totalAmt,
      big_Eggs: dailyproduction.big_Eggs,
      unsorted_Eggs: dailyproduction.unsorted_Eggs,
      small: dailyproduction.small,
      total_crates: dailyproduction.total_crates,
      egg_Pieces: dailyproduction.egg_Pieces,
      prod_percent: dailyproduction.prod_percent,
      staff_that_delete: staff.name,
      staff_that_delete_no: staff.staff_no,
    });
    const result = await deletedDailyRecordRepo.save(createdDeletedDailyRecord);

    if (dailyproduction.mortality > 0) {
      const birdPenRepo = databaseConnect.getRepository(birdPen);
      const foundBirdPen = await birdPenRepo.findOneBy({
        name: dailyproduction.pen,
      });
      let newStock =
        Number(foundBirdPen.stock) + Number(dailyproduction.mortality);
      let changes = {
        stock: newStock,
      };
      birdPenRepo.merge(foundBirdPen, changes);
      await birdPenRepo.save(foundBirdPen);
    }
    if (dailyproduction.feed_qty > 0) {
      const feedDetailsRepo = databaseConnect.getRepository(feedDetails);
      const foundFeedDetails = await feedDetailsRepo.findOneBy({
        code: dailyproduction.feed_code,
        unit: dailyproduction.feed_unit,
      });
      let newStock =
        Number(foundFeedDetails.stock) + Number(dailyproduction.feed_qty);
      let changes = {
        stock: newStock,
      };
      feedDetailsRepo.merge(foundFeedDetails, changes);
      await feedDetailsRepo.save(foundFeedDetails);
    }
    return result;
  } catch (err) {
    throw new Error(err.message);
  }
};
module.exports = {
  createStaff,
  createSupplier,
  createCustomer,
  createBirdIntake,
  createFeedDetails,
  createDailyProductionRecord,
  createMedicationRecord,
  createSalesRecord,
  createSuppliesRecord,
  createFeedType,
  updateCustomer,
  updateSupplier,
  updateStaff,
  createBirdPen,
  updateBirdPen,
  createBirdRemoved,
  updateFeedDetails,
  createDeletedDailyRecord,
};
