import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema(
	{
		clerk_user_id: {
			type: String,
			required: true,
			unique: true,
			sparse: true,
			index: true,
		},
		d_email: {
			type: String,
			required: true,
			trim: true,
			lowercase: true,
			unique: true,
		},
		d_name: { type: String, required: true, trim: true },
		d_dob: { type: String, required: true },
		reg_no: { type: String, required: true, trim: true },
		reg_year: { type: String, required: true, trim: true },
		state_medical_council: { type: String, required: true, trim: true },
		verification_status: {
			type: String,
			trim: true,
			enum: ["pending", "verified"],
			default: "pending",
		},
		clinic_add: { type: String, required: true, trim: true },
		verification_checked_at: { type: Date },
		verification_source: { type: String },
		verification_reason: { type: String },
		nmc_doctor_id: { type: String },
		nmc_profile_url: { type: String },
	},
	{ timestamps: true }
);

export default mongoose.models.Doctor || mongoose.model("Doctor", DoctorSchema);
