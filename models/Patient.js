import mongoose from "mongoose";

const PatientSchema = new mongoose.Schema(
	{
		clerk_user_id: {
			type: String,
			required: true,
			unique: true,
			sparse: true,
			index: true,
		},
		patient_id: {
			type: String,
			required: true,
			unique: true,
			index: true,
		},
		p_name: { type: String, required: true, trim: true },
		p_dob: { type: String, required: true },
		p_email: {
			type: String,
			required: true,
			trim: true,
			lowercase: true,
			unique: true,
		},
		p_address: { type: String, required: true, trim: true },
	},
	{ timestamps: true }
);

export default mongoose.models.Patient || mongoose.model("Patient", PatientSchema);
