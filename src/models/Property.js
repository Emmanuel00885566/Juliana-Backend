import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: "NGN"
    },
    type: {
      type: String,
      enum: ["rent", "sale", "lease"],
      required: true
    },
    category: {
      type: String,
      enum: ["apartment", "house", "land", "commercial"],
      required: true
    },
    location: {
      address: String,
      city: String,
      state: String
    },
    features: [String],
    images: [
      {
        url: String,
        publicId: String
      }
    ],
    isFeatured: {
      type: Boolean,
      default: false
    },
    status: {
      type: String,
      enum: ["available", "sold", "rented"],
      default: "available"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Property", propertySchema);