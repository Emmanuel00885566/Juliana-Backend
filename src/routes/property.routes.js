import express from "express";
import {
  createProperty,
  getProperties,
  getPropertyById,
  deleteProperty
} from "../controllers/property.controller.js";
import protect from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", getProperties);
router.get("/:id", getPropertyById);

router.post(
  "/",
  protect,
  upload.array("images", 5),
  createProperty
);

router.delete("/:id", protect, deleteProperty);

export default router;