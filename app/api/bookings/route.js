import { NextResponse } from "next/server";
import { connectToDb } from "@/lib/db";
import Booking from "@/models/Booking";

// Handle GET request
export async function GET() {
  try {
    await connectToDb(); // Ensure DB connection

    const bookings = await Booking.find(); // Fetch all bookings from DB

    return NextResponse.json({ success: true, data: bookings }, { status: 200 });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}


// Handle POST request
export async function POST(req) {
  try {
    await connectToDb(); // Ensure the database is connected

    const body = await req.json();
    const newBooking = new Booking(body);
    await newBooking.save(); // Save to database

    return NextResponse.json({ message: "Booking created successfully", data: newBooking }, { status: 201 });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
