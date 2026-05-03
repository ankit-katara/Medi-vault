import React from 'react';
import { TiTick } from "react-icons/ti";
import { Button } from "@/components/ui/button";
import { BsFileEarmarkLock2Fill } from "react-icons/bs";
import { LiaCertificateSolid } from "react-icons/lia";
import { BsFillMenuButtonWideFill } from "react-icons/bs";
import { SiSpringsecurity } from "react-icons/si";

const SecurityCard = () => {
    return (
        <div className="bg-gray-100 p-6 md:p-8 rounded-lg shadow-md max-w-full mx-auto">
            {/* Header */}
            <h1 className="text-2xl md:text-4xl font-bold mb-4 mt-6 md:mt-10 text-center px-4 md:px-20">
                Safety of your data is our <span className="text-green-600">top priority.</span>
            </h1>
            
            {/* Features List */}
            <div className="flex flex-col gap-4 mt-4 mb-6 px-4 md:px-20 lg:px-40 text-base md:text-lg text-gray-500">
                <p className="flex items-start">
                    <TiTick className="mt-1 mr-2 text-blue-600" /> Multi-level security checks
                </p>
                <p className="flex items-start">
                    <TiTick className="mt-1 mr-2 text-blue-600" /> Multiple data backups
                </p>
                <p className="flex items-start">
                    <TiTick className="mt-1 mr-2 text-blue-600" /> Stringent data privacy policies
                </p>
            </div>
            
            {/* Button */}
            <div className="flex justify-center">
                <Button
                    variant="outline"
                    className="bg-blue-700 text-white px-4 py-2 text-sm md:text-lg rounded-xl hover:text-blue-900 flex items-center gap-2"
                >
                    Read more
                </Button>
            </div>
            
            {/* Security Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-10 md:mt-14 mb-6 px-8 md:px-20 lg:px-32">
                <div className="text-center">
                    <BsFileEarmarkLock2Fill className="text-4xl md:text-5xl opacity-70 hover:opacity-100 hover:text-red-600 mx-auto" />
                    <p className="text-sm md:text-base mt-2">256-bit encryption</p>
                </div>
                <div className="text-center">
                    <LiaCertificateSolid className="text-4xl md:text-5xl opacity-70 hover:opacity-100 hover:text-yellow-500 mx-auto" />
                    <p className="text-sm md:text-base mt-2">ISO 27001 certified</p>
                </div>
                <div className="text-center">
                    <BsFillMenuButtonWideFill className="text-4xl md:text-5xl opacity-70 hover:opacity-100 hover:text-indigo-600 mx-auto" />
                    <p className="text-sm md:text-base mt-2">HIPAA compliant data centers</p>
                </div>
                <div className="text-center">
                    <SiSpringsecurity className="text-4xl md:text-5xl opacity-70 hover:opacity-100 hover:text-blue-800 mx-auto" />
                    <p className="text-sm md:text-base mt-2">DSCI member</p>
                </div>
            </div>
        </div>
    );
};

export default SecurityCard;
