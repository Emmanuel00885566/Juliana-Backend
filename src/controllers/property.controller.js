import Property from "../models/Property.js";
import cloudinary from "../config/cloudinary.js";

export const createProperty = async (req, res, next) => {
  try {
    let images = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await cloudinary.uploader.upload(file.path);
        images.push({
          url: result.secure_url,
          publicId: result.public_id
        });
      }
    }

    const property = await Property.create({
      ...req.body,
      features: req.body.features?.split(","),
      images
    });

    res.status(201).json(property);
  } catch (error) {
    next(error);
  }
};

export const getProperties = async (req, res, next) => {
  try {
    const filters = req.query;
    const properties = await Property.find(filters).sort("-createdAt");
    res.json(properties);
  } catch (error) {
    next(error);
  }
};

export const getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.json(property);
  } catch (error) {
    next(error);
  }
};

export const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    for (const image of property.images) {
      await cloudinary.uploader.destroy(image.publicId);
    }

    await property.deleteOne();
    res.json({ message: "Property deleted" });
  } catch (error) {
    next(error);
  }
};