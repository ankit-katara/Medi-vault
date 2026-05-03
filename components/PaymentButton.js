'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function PaymentPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [age, setAge] = useState('');
  const [location, setLocation] = useState('');
  const [symptom, setSymptom] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [responseId, setResponseId] = useState('');

  const router = useRouter();
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
  const CHECKOUT_URL = process.env.NEXT_PUBLIC_CHECKOUT_URL || "https://checkout.razorpay.com/v1/checkout.js";

  const loadScript = async (src) => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => {
        console.error("Failed to load script:", src);
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const createRazorpayOrder = async (amount, bookingDetails) => {
    try {
      const { data } = await axios.post(`${API_BASE_URL}/api/orders`, {
        amount: amount * 100,
        currency: 'INR',
      });
      handleRazorpayScreen(data.amount, bookingDetails);
    } catch (error) {
      console.error('Error creating order:', error?.response?.data || error.message);
    }
  };

  const handleRazorpayScreen = async (amount, bookingDetails) => {
    const res = await loadScript(`${CHECKOUT_URL}`);

    if (!res) {
      alert('Failed to load Razorpay SDK');
      return;
    }

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount,
      currency: 'INR',
      name: 'Medilink',
      description: 'Payment to Medilink',
      image: '#',
      handler: async function (response) {
        setResponseId(response.razorpay_payment_id);
        const orderId = response.razorpay_order_id || response.razorpay_payment_id;

        await axios.post(`${API_BASE_URL}/api/bookings`, {
          name: bookingDetails.name,
          email: bookingDetails.email,
          mobile: bookingDetails.mobile,
          age: bookingDetails.age,
          location: bookingDetails.location,
          symptom: bookingDetails.symptom,
          timeSlot: bookingDetails.timeSlot,
          appointmentDate: bookingDetails.appointmentDate,
          orderId,
          amountPaid: amount / 100,
        });

        alert('Payment is successfully done.');
        router.push('/book-appointment/nearby-doctor/book-now/order-list?success=true');
      },
      prefill: {
        name: bookingDetails.name,
        email: bookingDetails.email,
      },
      theme: {
        color: '#F4C430',
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  const handlePayment = () => {
    const bookingDetails = {
      name,
      email,
      mobile,
      age,
      location,
      symptom,
      timeSlot,
      appointmentDate,
    };
    createRazorpayOrder(10, bookingDetails);
  };

  return (
    <div className="container mx-auto p-4 max-w-md">
      <h2 className="text-xl font-semibold mb-4">Enter Booking Details</h2>

      <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)}
        className="w-full mb-3 px-4 py-2 border rounded" />

      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)}
        className="w-full mb-3 px-4 py-2 border rounded" />

      <input type="text" placeholder="Mobile" value={mobile} onChange={e => setMobile(e.target.value)}
        className="w-full mb-3 px-4 py-2 border rounded" />

      <input type="text" placeholder="Age" value={age} onChange={e => setAge(e.target.value)}
        className="w-full mb-3 px-4 py-2 border rounded" />

      <input type="text" placeholder="Location" value={location} onChange={e => setLocation(e.target.value)}
        className="w-full mb-3 px-4 py-2 border rounded" />

      <input type="text" placeholder="Symptom" value={symptom} onChange={e => setSymptom(e.target.value)}
        className="w-full mb-3 px-4 py-2 border rounded" />

      <input type="text" placeholder="Time Slot (e.g. 10:00 AM - 6:00 PM)" value={timeSlot} onChange={e => setTimeSlot(e.target.value)}
        className="w-full mb-3 px-4 py-2 border rounded" />

      <input type="date" placeholder="Appointment Date" value={appointmentDate} onChange={e => setAppointmentDate(e.target.value)}
        className="w-full mb-4 px-4 py-2 border rounded" />

      <button onClick={handlePayment}
        className="bg-blue-500 text-white px-4 py-2 rounded w-full">
        Pay ₹10
      </button>
    </div>
  );
}
