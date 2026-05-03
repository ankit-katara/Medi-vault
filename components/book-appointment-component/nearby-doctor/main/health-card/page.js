"use client";
import React, { useState, useEffect } from "react";
import { MdAddLocationAlt } from "react-icons/md";
import { BiSolidMessageRoundedAdd } from "react-icons/bi";
import { MdOutlineAddShoppingCart } from "react-icons/md";
import { FaFileMedical } from "react-icons/fa";
import { GrTest } from "react-icons/gr";
import { MdArticle } from "react-icons/md";
import { IoBagAddSharp } from "react-icons/io5";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Updated doctorsData with images
const doctorsData = [
  {
    id: 1,
    name: "Dr. John Doe",
    specialty: "Cardiologist",
    location: "New York",
    image: "../doctor.webp", // Add your image path here
  },
  {
    id: 2,
    name: "Dr. Jane Smith",
    specialty: "Dermatologist",
    location: "Los Angeles",
    image: "../doctor.webp", // Add your image path here
  },
  {
    id: 3,
    name: "Dr. Emily Johnson",
    specialty: "Pediatrician",
    location: "Chicago",
    image: "../doctor.webp", // Add your image path here
  },
  {
    id: 4,
    name: "Dr. Michael Brown",
    specialty: "Orthopedic",
    location: "Houston",
    image: "../doctor.webp", // Add your image path here
  },
];

export default function HealthCard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState([]);

  useEffect(() => {
    if (searchTerm.trim() === "" && specialtyFilter === "" && locationFilter === "") {
      setFilteredDoctors([]);
      return;
    }

    const results = doctorsData.filter((doctor) =>
      (searchTerm === "" || doctor.name.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (specialtyFilter === "" || doctor.specialty.toLowerCase() === specialtyFilter.toLowerCase()) &&
      (locationFilter === "" || doctor.location.toLowerCase() === locationFilter.toLowerCase())
    );
    setFilteredDoctors(results);
  }, [searchTerm, specialtyFilter, locationFilter]);


  return (
    <div className="bg-blue-800 text-white flex flex-col items-center w-full">
      {/* Title Section */}
      <h1 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8 mt-10 text-center px-4">
        Your home for health
      </h1>
      <h3 className="text-lg md:text-2xl font-bold mb-2 text-center">
        Find and Book
      </h3>

      {/* Search Section */}
      <div className="flex flex-col md:flex-row h-auto md:h-[50px] relative w-11/12 md:w-3/4 lg:w-1/2 mt-4 space-y-2 md:space-y-0">
        {/* Location Search with Live Suggestions */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-2 flex items-center pointer-events-none">
            <MdAddLocationAlt className="text-blue-800 text-xl mb-1" />
          </div>
          <input
            type="text"
            placeholder="Search by name, specialty, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-black pl-10 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-blue"
          />
        </div>

        <div className="flex gap-2 ml-2 h-10">
          <select
            className="border p-2 rounded-lg text-black"
            value={specialtyFilter}
            onChange={(e) => setSpecialtyFilter(e.target.value)}>
            <option value="">All Specialties</option>
            <option value="Cardiologist">Cardiologist</option>
            <option value="Dermatologist">Dermatologist</option>
            <option value="Pediatrician">Pediatrician</option>
            <option value="Orthopedic">Orthopedic</option>
          </select>
          <select
            className="border p-2 rounded-lg text-black"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}>
            <option value="">All Locations</option>
            <option value="New York">New York</option>
            <option value="Los Angeles">Los Angeles</option>
            <option value="Chicago">Chicago</option>
            <option value="Houston">Houston</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <Card key={doctor.id} className="p-4 shadow-md border border-gray-200">
              <CardContent>
                {/* Display Doctor Image */}
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-24 h-24 rounded-full object-cover mb-4"
                />
                <h2 className="text-lg font-semibold">{doctor.name}</h2>
                <p className="text-gray-600">{doctor.specialty}</p>
                <p className="text-gray-500">{doctor.location}</p>

                {/* Book Now Button */}
                {/* <button
                  onClick={() => handleBooking(doctor.name)}
                  className="mt-4 bg-primary-blue text-white  bg-blue-800  py-2 px-4 rounded-full"
                >
                  Book Now
                </button> */}
                <Link href="/book-appointment/nearby-doctor/book-now" >
                  <Button
                    variant="outline"
                    className="bg-blue-800 mt-5 text-white px-4 py-2 rounded-full hover:bg-white w-full sm:w-auto"
                  >
                     Book Now
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="text-gray-500">No doctors found.</p>
        )}
      </div>

      {/* Features Section */}
      <div className="flex flex-wrap justify-center w-full mt-12 hover:cursor-pointer h-auto bg-blue-900 py-8 px-4">
        {[
          { icon: <BiSolidMessageRoundedAdd />, text: "Consult with a doctor" },
          { icon: <MdOutlineAddShoppingCart />, text: "Order Medicines" },
          { icon:<Link href="/book-appointment/nearby-doctor/book-now/order-list"> <FaFileMedical /></Link>, text: "View booking records" },
          { icon: <GrTest />, text: "Book test" },
          { icon: <MdArticle />, text: "Read articles" },
          { icon: <IoBagAddSharp />, text: "For healthcare providers" },
        ].map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center w-1/2 md:w-1/4 lg:w-1/6 space-y-2 mb-4"
          >
            <span className="material-icons text-2xl">{item.icon}</span>
            <span className="text-sm text-center">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
