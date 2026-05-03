import React from "react";
import ConsultationCard from "@/components/book-appointment-component/consultation-card/page";
import Footer from "../footer/page";
import Link from "next/link";


const services = [
  {
    title: "Instant Video Consultation",
    description: "Connect within 60 secs",
    imageSrc: "../consult.webp",
    link:"/book-appointment"
  },
  {
    title: "Find Doctors Near You",
    description: "Confirmed appointments",
    imageSrc: "../doctor.webp",
    link:"/book-appointment/nearby-doctor"
  },
  {
    title: "Surgeries",
    description: "Safe and trusted surgery centers",
    imageSrc: "../surg.jpeg",
    link:"/book-appointment"
  },
];

const MedicalServices = () => {
  return (
    <>
      <div className="container flex justify-center mx-auto px-4 py-8">
        <div className="justify-center grid grid-cols-1 w-[900px] sm:grid-cols-2 lg:grid-cols-3 gap-6 px-10">
          {services.map((service, index) => (  
            <Link href={service.link} key={index}>
            <div className="rounded-2xl overflow-hidden shadow-lg bg-white m-4 hover:cursor-pointer">
              <img
                className="w-full h-48 object-cover"
                src={service.imageSrc}
                alt={service.title}
              />
              <div className="px-6 py-4">
                <div className="font-bold text-xl mb-2">{service.title}</div>
                <p className="text-gray-700 text-base">{service.description}</p>
              </div>
            </div>
          </Link>
          ))}
        </div>
      </div>
      <ConsultationCard />
      <Footer />
    </>
  );
};

export default MedicalServices;
