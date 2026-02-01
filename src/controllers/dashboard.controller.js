import Property from "../models/Property.js";
import Testimonial from "../models/Testimonial.js";

export const getDashboardStats = async (req, res, next) => {
  try {
    const totalProperties = await Property.countDocuments();
    const featuredProperties = await Property.countDocuments({ isFeatured: true });
    const testimonials = await Testimonial.countDocuments();

    res.json({
      totalProperties,
      featuredProperties,
      testimonials
    });
  } catch (error) {
    next(error);
  }
};
