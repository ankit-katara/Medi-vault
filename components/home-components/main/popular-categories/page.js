import React from 'react'

const categories = [
    {
        name: "Accessories",
        items: 18,
        image: "../medi6.jpeg"
    },
    {
        name: "Diagnostic Equipment",
        items: 17,
        image: "../medi1.jpeg",
    },
    {
        name: "Home Care",
        items: 17,
        image: "../medi7.jpeg"
    },
    {
        name: "Hospital Equipment",
        items: 17,
        image: "../medi2.jpeg",
    },
    {
        name: "Independent Living",
        items: 18,
        image: "../medi3.jpeg",
    },
    {
        name: "Infection Control",
        items: 18,
        image: "../medi5.jpeg",
    },
];


export default function PopularCategories() {
    return (
        <div className="container mx-auto py-8">
            <h2 className="text-2xl font-bold mb-6 text-blue-800 ml-4" >
                Most Popular Categories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {categories.map((category, index) => (
                    <div
                        key={index}
                        className="bg-white shadow-md rounded-lg p-4 text-center"
                    >
                        <img
                            src={category.image}
                            alt={category.name}
                            className="w-full h-32 object-cover mb-4 hover:shadow-xl"
                        />
                        <h3 className="text-lg font-semibold text-blue-800 hover:text-red-600 hover:cursor-pointer">{category.name}</h3>{" "}
                        <p className="text-gray-600 opacity-50 hover:opacity-100 hover:cursor-pointer hover:underline">{category.items} item(s)</p>{" "}
                    </div>
                ))}
            </div>
        </div>
    )
}
