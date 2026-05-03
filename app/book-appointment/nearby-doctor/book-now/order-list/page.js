"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function OrderList() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState(null);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  useEffect(() => {
    async function fetchBookings() {
      try {
        const { data } = await axios.get(`${API_BASE_URL}/api/bookings`);
        setBookings(data.data || []);
      } catch (err) {
        console.error("🔥 Error fetching bookings:", err);
        setError("Failed to fetch appointments. Please try again later.");
      }
    }
    fetchBookings();
  }, []);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Your Appointments</h2>
        <Link href="/book-appointment/nearby-doctor">
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Book Now
          </button>
        </Link>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Patient Name</th>
         
            <th className="border p-2">Date</th>
            <th className="border p-2">Time</th>
            <th className="border p-2">Amount Paid</th>
            <th className="border p-2">Download Ticket</th>
          </tr>
        </thead>
        <tbody>
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <tr key={booking._id} className="text-center">
                <td className="border p-2">{booking.name}</td>
          
                <td className="border p-2">
                  {booking.appointmentDate
                    ? new Date(booking.appointmentDate).toISOString().split("T")[0]
                    : "N/A"}
                </td>
                <td className="border p-2">{booking.timeSlot || "N/A"}</td>
                <td className="border p-2">₹{booking.amountPaid || "0"}</td>
                <td className="border p-2">
                  <a
                    href={`${API_BASE_URL}/api/download-ticket?orderId=${booking.orderId}&name=${encodeURIComponent(
                      booking.name
                    )}&age=${booking.age}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 underline"
                  >
                    Download
                  </a>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="border p-4 text-center">
                {error ? "Error loading appointments." : "No appointments found."}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
