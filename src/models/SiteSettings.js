import mongoose from "mongoose";

const siteSettingsSchema = new mongoose.Schema(
  {
    agentName: String,
    brandName: String,
    phone: String,
    whatsapp: String,
    email: String,
    address: String,

    socialLinks: {
      instagram: String,
      twitter: String,
      facebook: String,
      linkedin: String
    },

    brandColors: {
      primary: String,
      secondary: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("SiteSettings", siteSettingsSchema);