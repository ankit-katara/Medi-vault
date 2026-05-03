import mongoose from "mongoose";

const DocPatientSchema = new mongoose.Schema(
  {
    d_email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    p_email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.DocPatient ||
  mongoose.model("DocPatient", DocPatientSchema);
