import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true },
    jobTitle: { type: String, required: true },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    status: {
      type: String,
      enum: ["applied", "interviewing", "offer", "rejected"],
      default: "applied",
    },

    appliedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

const appliationModel = mongoose.model("Application", applicationSchema);

export default appliationModel;
