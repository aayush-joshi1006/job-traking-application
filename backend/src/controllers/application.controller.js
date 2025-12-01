// controllers/application.controller.js
import mongoose from "mongoose";
import Application from "../models/application.model.js"; // update path if needed

const ALLOWED_STATUSES = ["applied", "interviewing", "offer", "rejected"];

export const getAllJobs = async (req, res) => {
  try {
    const userId = req.user && req.user._id;
    if (!userId)
      return res.status(401).json({ success: false, message: "Unauthorized" });

    // Accept either page/limit or pageNumber/pageSize
    let {
      status,
      search,
      page: pageQuery,
      limit: limitQuery,
      pageNumber,
      pageSize,
      sortBy = "createdAt",
      order = "desc",
    } = req.query;

    const page = Math.max(Number(pageQuery ?? pageNumber ?? 1), 1);
    const limit = Math.max(Number(limitQuery ?? pageSize ?? 10), 1);
    const skip = (page - 1) * limit;
    const sortOrder = order === "asc" ? 1 : -1;

    const filter = { user: userId };

    if (status && ALLOWED_STATUSES.includes(status)) filter.status = status;
    if (search) filter.companyName = { $regex: search, $options: "i" };

    const [total, jobs] = await Promise.all([
      Application.countDocuments(filter),
      Application.find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit),
    ]);

    const totalPages = limit ? Math.max(Math.ceil(total / limit), 1) : 1;

    return res.status(200).json({
      success: true,
      data: jobs,
      meta: {
        total,
        page,
        pageSize: limit,
        totalPages,
      },
    });
  } catch (err) {
    console.error("getAllJobs error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const createApplication = async (req, res) => {
  try {
    const userId = req.user && req.user._id;
    if (!userId)
      return res.status(401).json({ success: false, message: "Unauthorized" });

    const { companyName, jobTitle, appliedAt, status } = req.body;

    if (!jobTitle || String(jobTitle).trim() === "")
      return res
        .status(400)
        .json({ success: false, message: "jobTitle is required" });

    if (!companyName || String(companyName).trim() === "")
      return res
        .status(400)
        .json({ success: false, message: "Comapany Name is required" });

    if (status && !ALLOWED_STATUSES.includes(status))
      return res
        .status(400)
        .json({ success: false, message: "Invalid status value" });

    const application = await Application.create({
      companyName: companyName.trim(),
      jobTitle: jobTitle.trim(),
      user: userId,
      appliedAt: appliedAt ? new Date(appliedAt) : undefined,
      status: status || undefined,
    });

    return res.status(201).json({ success: true, data: application });
  } catch (err) {
    console.error("createApplication error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const userId = req.user && req.user._id;
    if (!userId)
      return res.status(401).json({ success: false, message: "Unauthorized" });

    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ success: false, message: "Invalid id" });

    if (!status || !ALLOWED_STATUSES.includes(status))
      return res
        .status(400)
        .json({ success: false, message: "Invalid or missing status" });

    const application = await Application.findById(id);
    if (!application)
      return res
        .status(404)
        .json({ success: false, message: "Application not found" });

    // ownership check
    if (String(application.user) !== String(userId))
      return res
        .status(403)
        .json({ success: false, message: "Forbidden: not your application" });

    application.status = status;
    await application.save();

    return res.status(200).json({ success: true, data: application });
  } catch (err) {
    console.error("updateStatus error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const deleteApplication = async (req, res) => {
  try {
    const userId = req.user && req.user._id;
    if (!userId)
      return res.status(401).json({ success: false, message: "Unauthorized" });

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ success: false, message: "Invalid id" });

    const application = await Application.findById(id);
    if (!application)
      return res
        .status(404)
        .json({ success: false, message: "Application not found" });

    // ownership check
    if (String(application.user) !== String(userId))
      return res
        .status(403)
        .json({ success: false, message: "Forbidden: not your application" });

    await application.deleteOne();

    return res
      .status(200)
      .json({ success: true, message: "Application deleted" });
  } catch (err) {
    console.error("deleteApplication error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
