// 'use client'
// import React from 'react'
// import { useState } from "react";
// import { Button } from "@/components/ui/button";

// import { useEffect } from "react";


// const products = [
//     {
//         id: 1,
//         name: "Quis pork belly ullamco iruredo lorem",
//         imageSrc: "../medi6.jpeg",
//         originalPrice: 128.0,
//         discountedPrice: 110.0,
//         discount: 14,
//         available: 6599,
//     },
//     {
//         id: 2,
//         name: "Drumstick pastrami kevin andouille spare",
//         imageSrc: "../medi1.jpeg",
//         originalPrice: 96.0,
//         discountedPrice: 85.0,
//         discount: 11,
//         available: 1385,
//     },
//     {
//         id: 3,
//         name: "Lorem salami labore aliquip eiusmod aliqua",
//         imageSrc: "../medi2.jpeg",
//         originalPrice: 132.0,
//         discountedPrice: 110.0,
//         discount: 17,
//         available: 4378,
//     },
//     {
//         id: 4,
//         name: "Sausage hambur tempor rump pork belly",
//         imageSrc: "/../medi3.jpeg",
//         originalPrice: 83.0,
//         discountedPrice: 75.0,
//         discount: 10,
//         available: 5431,
//     },
//     {
//         id: 5,
//         name: "Ground round salami beef ribs tongue",
//         imageSrc: "../medi5.jpeg",
//         originalPrice: 90.0,
//         discountedPrice: 70.0,
//         discount: 22,
//         available: 5565,
//     },
// ];


// export default function SpecialOffer() {

//     const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
//     useEffect(() => {
//         const timer = setInterval(() => {
//             setTimeLeft(calculateTimeLeft());
//         }, 1000);
//         return () => clearInterval(timer);
//     }, []);
//     function calculateTimeLeft() {
//         const endTime = new Date("2025-03-31T23:59:59").getTime(); // Set your offer end date and time
//         const now = new Date().getTime();
//         const difference = endTime - now;
//         const timeLeft = {
//             days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//             hours: Math.floor(
//                 (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
//             ),
//             minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
//             seconds: Math.floor((difference % (1000 * 60)) / 1000),
//         };
//         return timeLeft;
//     }

//     return (
//         <div className="container mx-auto py-8 mb-10">
//             <div className="flex flex-col sm:flex-row justify-center items-center">
//                 <h2 className="text-2xl text-blue-900 font-bold text-center mb-4 sm:mb-0 sm:mr-4">
//                     SPECIAL OFFER
//                 </h2>
//                 <h2 className="text-2xl text-red-600 font-bold text-center mb-4 sm:mb-0 sm:ml-1">
//                     OF THE WEEK
//                 </h2>
//                 <div className="flex flex-wrap justify-center sm:ml-5 space-x-2 sm:space-x-4 mt-4 sm:mt-0">
//                     <div className="bg-red-600 text-white px-4 py-2">
//                         {timeLeft.days} DAYS
//                     </div>
//                     <div className="bg-red-600 text-white px-4 py-2">
//                         {timeLeft.hours} HRS
//                     </div>
//                     <div className="bg-red-600 text-white px-4 py-2">
//                         {timeLeft.minutes} MINS
//                     </div>
//                     <div className="bg-red-600 text-white px-4 py-2">
//                         {timeLeft.seconds} SECS
//                     </div>
//                 </div>
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 border-2 border-red-600">
//                 {products.map((product) => (
//                     <div key={product.id} className=" p-4 rounded-lg">
//                         <div className="relative">
//                             <img
//                                 src={product.imageSrc}
//                                 alt={product.name}
//                                 className="w-full h-48 object-cover rounded-lg"
//                             />
//                             <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded-full">
//                                 -{product.discount}%
//                             </div>
//                         </div>
//                         <p className="mt-4 text-sm font-semibold text-blue-800">{product.name}</p>
//                         <div className="flex items-center mb-2">
//                                 <div className="flex space-x-1">
//                                     {[...Array(5)].map((_, i) => (
//                                         <svg key={i} className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
//                                             <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.54-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
//                                         </svg>
//                                     ))}
//                                 </div>
//                             </div>
//                         <div className="flex items-center mt-2">
//                             <span className="text-red-600 text-xl font-bold">
//                                 ${product.discountedPrice.toFixed(2)}
//                             </span>
//                             <span className="text-gray-500 line-through ml-2">
//                                 ${product.originalPrice.toFixed(2)}
//                             </span>
//                         </div>

//                         <Button
//                             variant="outline"
//                             className="bg-white border-2 border-red-600 text-blue-800 px-4 py-2 hover:bg-red-600 hover:text-white flex items-center gap-2 w-full justify-center"
//                         >
//                             ADD TO CART
//                         </Button>
//                         <div className="mt-2 text-gray-500 flex">
//                             <p>No. of pcs <br />available</p>
//                             <h1 className="text-2xl ml-4 text-blue-800">{product.available}</h1>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     )
// }
