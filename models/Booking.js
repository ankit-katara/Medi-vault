import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: String, required: true },
  email: { type: String, required: true },
  mobile: { type: String, required: true },
  appointmentDate: { type: String, required: true },
  timeSlot: { type: String, required: true },
  amountPaid: { type: Number, required: true },
  orderId: { type: String, required: true },
  paymentStatus: { type: String, default: "Success" },
});

export default mongoose.models.Booking || mongoose.model("Booking", BookingSchema);
