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
  supplier,
  pen,
  price,
  cost,
  date_dispc,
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
      supplier,
      pen,
      price,
      cost,
      date_dispc,
      level,
      attenedant_name,
      attenedant_staff_no,
    });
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
  stock_code,
  mortality,
  feed_intake_bag,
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
    const createdDailyProductionRecord = dailyProductionRecordRepo.create({
      pen,
      date,
      stock_code,
      mortality,
      feed_intake_bag,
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
};
