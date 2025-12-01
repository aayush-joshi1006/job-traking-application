import express from "express";
import { protect } from "../middleware/user.midleware.js";
import {
  createApplication,
  deleteApplication,
  getAllJobs,
  updateStatus,
} from "../controllers/application.controller.js";

const applicationRoutes = express.Router();

applicationRoutes.get("/", protect, getAllJobs);
applicationRoutes.post("/", protect, createApplication);
applicationRoutes.put("/:id", protect, updateStatus);
applicationRoutes.delete("/:id", protect, deleteApplication);

export default applicationRoutes;
