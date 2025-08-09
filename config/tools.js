const FeedType = require("../model/FeedType");
const FeedDetails = require("../model/FeedDetails");
const BirdPen = require("../model/BirdPen");
const Supplier = require("../model/Supplier");

const getAllFeedType = async () => {
  try {
    const foundFeedType = await FeedType.find();
    let result = [];
    foundFeedType.forEach((feed) => {
      result.push(feed.type);
    });
    return result;
  } catch (err) {
    throw new Error(err.message);
  }
};
const getAllFeedDetails = async () => {
  try {
    const foundFeedDetails = await FeedDetails.find();
    return foundFeedDetails;
  } catch (err) {
    throw new Error(err.message);
  }
};
const getAllBirdPen = async () => {
  try {
    const foundPen = await BirdPen.find();
    let result = [];
    foundPen.forEach((pen) => {
      result.push(pen);
    });
    return result;
  } catch (err) {
    throw new Error(err);
  }
};

const getAllFeedCode = async () => {
  try {
    const foundFeedType = await FeedType.find();
    let result = [];
    foundFeedType.forEach((feed) => {
      result.push(feed.name);
    });
    return result;
  } catch (err) {
    throw new Error(err.message);
  }
};
// const reorderList = async () => {
//   let status = false;
//   let reorderMsg = [];
//   const feed_details = await FeedDetails.find();
//   feed_details.forEach((feed) => {
//     console.log("rer:", feed.reorder_L, feed.stock);
//     if (feed.reorder_L >= feed.stock) {
//       status = true;
//       reorderMsg.push(`feed ${feed.code} as reached reorder level !!!`);
//     } else {
//       status = false;
//       reorderMsg = [];
//     }
//   });

//   return {
//     status,
//     reorderMsg,
//   };
// };
const getAllSupplier = async () => {
  try {
    const foundSupplier = await Supplier.find();
    let result = [];
    foundSupplier.forEach((supplier) => {
      result.push(supplier.name);
    });
    return result;
  } catch (err) {
    throw new Error(err.message);
  }
};
const desideAdminStatus = (User) => {
  if (!User || !User.level) {
    return false;
  }
  if (User.level == "director" || User.level == "manager") {
    return true;
  } else {
    return false;
  }
};
const feedReorderAlart = async () => {
  try {
    const feed_details = await FeedDetails.find();
    let result = []; // array to store messages
    feed_details.forEach((feed) => {
      if (Number(feed.reorder_L) >= Number(feed.stock)) {
        let message = `Feed with code ${feed.code} has reached reorder level, please order more feed.`;
        result.push(message);
      }
    });
    return result;
  } catch (err) {
    throw new Error(err.message);
  }
};
module.exports = {
  getAllFeedType,
  getAllBirdPen,
  getAllFeedCode,
  getAllSupplier,
  getAllFeedDetails,
  desideAdminStatus,
  feedReorderAlart,
};
