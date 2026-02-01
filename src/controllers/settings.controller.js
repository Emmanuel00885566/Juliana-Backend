import SiteSettings from "../models/SiteSettings.js";

export const getSettings = async (req, res, next) => {
  try {
    const settings = await SiteSettings.findOne();
    res.json(settings);
  } catch (error) {
    next(error);
  }
};

export const updateSettings = async (req, res, next) => {
  try {
    const settings = await SiteSettings.findOneAndUpdate(
      {},
      req.body,
      { new: true, upsert: true }
    );

    res.json(settings);
  } catch (error) {
    next(error);
  }
};