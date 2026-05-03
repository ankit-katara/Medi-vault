import React from 'react'
import { TbTruckDelivery } from "react-icons/tb";
import { GiTestTubes } from "react-icons/gi";
import { FaRegCreditCard } from "react-icons/fa";
import { BiMessageRoundedAdd } from "react-icons/bi";

export default function Service() {
  return (
    <div className="flex flex-wrap justify-around gap-4 mt-7 mb-7">
        <div className="flex items-start w-full sm:w-[45%] lg:w-auto hover:cursor-pointer">
          <TbTruckDelivery className="w-10 h-10 mt-1 mr-3 bg-gray-200 rounded-lg p-2" />
          <div>
            <b className="hover:text-red-600">Free Shipping</b>
            <br />
            <span className="opacity-50 text-black hover:underline hover:opacity-100">
              On Orders Over $10
            </span>
          </div>
        </div>

        <div className="flex items-start w-full sm:w-[45%] lg:w-auto hover:cursor-pointer">
          <GiTestTubes className="w-10 h-10 mt-1 mr-3 bg-gray-200 rounded-lg p-2" />
          <div>
            <b className="hover:text-red-600">Free Treat</b>
            <br />
            <span className="opacity-50 text-black hover:underline hover:opacity-100">
              100% Secure Payment
            </span>
          </div>
        </div>

        <div className="flex items-start w-full sm:w-[45%] lg:w-auto hover:cursor-pointer">
          <FaRegCreditCard className="w-10 h-10 mt-1 mr-3 bg-gray-200 rounded-lg p-2" />
          <div>
            <b className="hover:text-red-600">Shop with Confidence</b>
            <br />
            <span className="opacity-50 text-black hover:underline hover:opacity-100">
              Support Online 24/24
            </span>
          </div>
        </div>

        <div className="flex items-start w-full sm:w-[45%] lg:w-auto hover:cursor-pointer">
          <BiMessageRoundedAdd className="w-10 h-10 mt-1 mr-3 bg-gray-200 rounded-lg p-2" />
          <div>
            <b className="hover:text-red-600">Friendly Services</b>
            <br />
            <span className="opacity-50 text-black hover:underline hover:opacity-100">
              Dedicated 24/7 Support
            </span>
          </div>
        </div>
      </div>
  )
}
