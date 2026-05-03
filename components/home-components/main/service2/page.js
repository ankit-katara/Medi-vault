import React from 'react'

export default function Service2() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center mt-10 mb-24 ">
            <div className="w-[22rem] bg-white rounded-lg shadow-lg ">
                <img
                    src="../image6.png"
                    alt="Medicine 1"
                    className="rounded-t-lg object-cover w-full"
                />
            </div>
            <div className="w-[22rem] bg-white rounded-lg shadow-lg">
                <img
                    src="../image4.png"
                    alt="Medicine 2"
                    className="rounded-t-lg object-cover w-full"
                />
            </div>
            <div className="w-[22rem] bg-white rounded-lg shadow-lg">
                <img
                    src="../image5.png"
                    alt="Medicine 3"
                    className="rounded-t-lg object-cover w-full"
                />
            </div>
        </div>
    )
}
