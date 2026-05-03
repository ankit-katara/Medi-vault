import { NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(req) {
  try {
    const body = await req.json();

    if (!body.amount || !body.currency) {
      return NextResponse.json({ error: "Amount and currency are required" }, { status: 400 });
    }

    const options = {
      amount: body.amount * 100, // Convert rupees to paise
      currency: body.currency || "INR",
      receipt: `receipt_${Date.now()}`,
      payment_capture: 1,
    };

    const response = await razorpay.orders.create(options);

    return NextResponse.json({
      success: true,
      order_id: response.id,
      amount: response.amount / 100, // Convert back to rupees for frontend
      message: "Booking successful!",
    });
  } catch (error) {
    console.error("Payment Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
