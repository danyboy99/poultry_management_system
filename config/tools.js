const FeedType = require("../model/FeedType");
const BirdPen = require("../model/BirdPen");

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

const getAllBirdPen = async () => {
  try {
    const foundPen = await BirdPen.find();
    let result = [];
    foundPen.forEach((pen) => {
      result.push(pen.name);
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
      result.push(feed.code);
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
};
