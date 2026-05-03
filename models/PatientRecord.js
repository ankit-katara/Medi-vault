import mongoose from "mongoose";

const PatientRecordSchema = new mongoose.Schema(
	{
		p_email: {
			type: String,
			required: true,
			trim: true,
			lowercase: true,
			index: true,
		},
		img_id: { type: String, required: true, trim: true },
		file_name: { type: String, trim: true },
		mime_type: { type: String, trim: true },
		encr_aes_key: { type: String, required: true, trim: true },
		aes_iv: { type: String, required: true, trim: true },
		aes_tag: { type: String, required: true, trim: true },
		date: { type: String, required: true },
		time: { type: String, required: true },
	},
	{ timestamps: true }
);

export default mongoose.models.PatientRecord ||
	mongoose.model("PatientRecord", PatientRecordSchema);
