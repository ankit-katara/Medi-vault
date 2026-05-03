'use client'
import React from 'react'
import { useState } from "react";
import { Button } from "@/components/ui/button";

const carouselItems = [
    {
        id: 1,
        image: "../slider1.jpeg",
        title: "First Slide",
        description: "Dupax 20 Tablet",
    },
    {
        id: 2,
        image: "../slider2.jpeg",
        title: "Second Slide",
        description: "Urikind Tablet",
    },
    {
        id: 3,
        image: "../slider3.jpeg",
        title: "Third Slide",
        description: "Duralast 30 Tablet",
    },
];


export default function Slidder() {

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === carouselItems.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? carouselItems.length - 1 : prevIndex - 1
        );
    };


    return (
        <div className="flex ">
            <div>
                {/* <div>
          <Card className="w-[350px] h-80">
            <CardHeader>
            
            </CardHeader>
            <CardContent>
             
            </CardContent>
            <CardFooter className="flex justify-between">
             
            </CardFooter>
          </Card>
        </div> */}
            </div>
            <div className="relative w-full max-w-4xl mx-auto overflow-hidden mt-1 mb-3 shadow-lg">
                {/* Carousel Items */}
                <div
                    className="flex transition-transform duration-500"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {carouselItems.map((item) => (
                        <div
                            key={item.id}
                            className="min-w-full h-56 sm:h-64 md:h-80 bg-gray-200 flex items-center justify-center relative"
                        >
                            {/* Carousel Image */}
                            <img
                                src={item.image}
                                alt={item.title}
                                className="absolute inset-0 w-full h-full object-contain"
                            />
                            {/* Content Overlay */}
                            <div className="absolute bottom-4 left-4 sm:left-6 md:left-8 p-2 sm:p-3 rounded-lg text-white">
                                <Button
                                    variant="outline"
                                    className="bg-blue-800 text-white text-xs sm:text-sm md:text-base px-3 py-1 sm:px-4 sm:py-2 rounded-full hover:text-blue-800 flex items-center gap-2 w-full justify-center"
                                >
                                    Buy Now
                                </Button>
                                <p className="text-xs sm:text-sm md:text-base mt-1 text-black">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation Buttons */}
                <button
                    className="absolute top-1/2 left-2 sm:left-4 -translate-y-1/2 text-black rounded-full p-2 sm:p-3 md:p-4 hover:bg-white"
                    onClick={prevSlide}
                >
                    &#10094;
                </button>
                <button
                    className="absolute top-1/2 right-2 sm:right-4 -translate-y-1/2  text-black rounded-full p-2 sm:p-3 md:p-4 hover:bg-white"
                    onClick={nextSlide}
                >
                    &#10095;
                </button>

                {/* Dots Navigation */}
                <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                    {carouselItems.map((_, index) => (
                        <button
                            key={index}
                            className={`w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full ${currentIndex === index ? "bg-white" : "bg-gray-500"
                                }`}
                            onClick={() => setCurrentIndex(index)}
                        />
                    ))}
                </div>
            </div>

            <div className="flex justify-center items-center ">
                {/* <div>
          <Card className="w-[350px] h-80">
            <CardHeader>
            
            </CardHeader>
            <CardContent>
             
            </CardContent>
            <CardFooter className="flex justify-between">
             
            </CardFooter>
          </Card>
        </div> */}
            </div>
        </div>
    )
}
