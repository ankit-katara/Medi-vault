import mongoose from "mongoose";

const AppointmentSchema = new mongoose.Schema(
	{
		patientId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Patient",
			required: true,
		},
		doctorId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Doctor",
			required: true,
		},
		date: { type: String, required: true },
		time: { type: String, required: true },
		status: { type: String, default: "Scheduled" },
		notes: { type: String },
	},
	{ timestamps: true }
);

export default mongoose.models.Appointment ||
	mongoose.model("Appointment", AppointmentSchema);
