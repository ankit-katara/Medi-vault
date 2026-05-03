"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import "react-datepicker/dist/react-datepicker.css";
import Modal from "react-modal"; // Add this library
import PaymentButton from "@/components/PaymentButton"; 


export default function DoctorForm() {

  const [formData, setFormData] = useState({

  });
  
  const [paymentModalIsOpen, setPaymentModalIsOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Appointment Details:", formData);
    setPaymentModalIsOpen(true); // Open payment modal
  };


  const closePaymentModal = () => {
    setPaymentModalIsOpen(false);
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow-md rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Doctor Appointment Form</h2>
      <form onSubmit={handleSubmit} className="grid gap-4">
       
        <Button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-md">Book Appointment</Button>
      </form>

      <Modal isOpen={paymentModalIsOpen} onRequestClose={closePaymentModal} ariaHideApp={false} className="modal ">
        <div className="p-6 bg-white rounded shadow-md mt-24 w-full ">
          <p className="mb-4"><b> Note:</b> You pay 10 rupees for booking fees.</p>
          {/* 
           */}
           <PaymentButton />
          <Button onClick={closePaymentModal} className="mt-4 w-full bg-gray-500 text-white py-2 rounded-md">Cancel</Button>
        </div>
      </Modal>
    </div>
  );
}
