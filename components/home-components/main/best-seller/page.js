// import Head from 'next/head';
// import { Button } from "@/components/ui/button";

// export default function BestSeller() {
//     const products = [
//         {
//             name: "Venison duis jowl pork chop beefribs",
//             price: "$35.00",
//             image: "../image2.png",
//         },
//         {
//             name: "Capicola ex andouille utfatback adshoulder",
//             price: "$61.00",
//             image: "../image4.png",
//         },
//         {
//             name: "Turkey sausage sirloin capicola shoulder",
//             price: "$64.00",
//             image: "../image5.png",
//         },
//         {
//             name: "Phicken pork aliqua ullamco proident",
//             price: "$65.00",
//             image: "../image6.png",
//         },
//         {
//             name: "Falcatra landjaeger nisi salami meatloaf tongue",
//             price: "$66.00",
//             image: "../image7.png",
//         },
//     ];

//     return (
//         <div>
//             <Head>
//                 <title >Top 10 Bestsellers</title>
//             </Head>
//             <main className="container mx-auto p-4">
//                 <h1 className="text-2xl font-bold mb-4 text-blue-800">Top 10 Bestsellers In:</h1>
//                 <nav className="flex space-x-4 mb-4">
//                     <a href="#" className="text-red-500 underline">DIAGNOSTIC EQUIPMENT</a>
//                     <a href="#" className="text-gray-500 hover:text-red-600 hover:underline">HOME CARE</a>
//                     <a href="#" className="text-gray-500 hover:text-red-600 hover:underline">HOSPITAL EQUIPMENT</a>
//                 </nav>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
//                     {products.map((product, index) => (
//                         <div key={index} className="border p-4 rounded-lg">
//                             <img src={product.image} alt={product.name} className="w-full h-48 object-cover mb-4" />
//                             <h2 className="text-sm text-blue-800 font-semibold mb-2 ">{product.name}</h2>
//                             <div className="flex items-center mb-2">
//                                 <div className="flex space-x-1">
//                                     {[...Array(5)].map((_, i) => (
//                                         <svg key={i} className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
//                                             <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.54-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
//                                         </svg>
//                                     ))}
//                                 </div>
//                             </div>
//                             <p className="text-xl font-bold mb-4">{product.price}</p>
//                             <Button
//                                 variant="outline"
//                                 className="bg-white border-2 border-red-600 text-blue-800 px-4 py-2 hover:bg-red-600 hover:text-white flex items-center gap-2 w-full justify-center"
//                             >
//                                 ADD TO CART
//                             </Button>
//                         </div>
//                     ))}
//                 </div>
//             </main>
//         </div>
//     );
// }
