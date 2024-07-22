const databaseConnect = require("./databaseconfig");
const feedType = require("../entries/feedtype");
const birdPen = require("../entries/bird-pen");
const feedtype = require("../entries/feedtype");

const getAllFeedType = async () => {
  try {
    const feedTypeRepo = databaseConnect.getRepository(feedType);
    const foundFeedType = await feedTypeRepo.find();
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
    const birdPenRepo = databaseConnect.getRepository(birdPen);
    const foundPen = await birdPenRepo.find();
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
    const feedTypeRepo = databaseConnect.getRepository(feedtype);
    const foundFeedType = await feedTypeRepo.find();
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
