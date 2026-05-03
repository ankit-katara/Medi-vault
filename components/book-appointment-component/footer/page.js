import { SiVisa } from "react-icons/si";
import { SiCirrusci } from "react-icons/si";
import { PiPaypalLogoFill } from "react-icons/pi";
import { FaAmazonPay } from "react-icons/fa";
import { FaEbay } from "react-icons/fa6";
import { FaLink } from "react-icons/fa6";

export default function Footer() {
  return (
    <div className="w-full bg-gray-100">
      <div className="flex flex-col md:flex-row md:justify-between p-4">
        {/* Left Section */}
        <div className="w-full md:w-1/3 mt-3">
          <div className="flex items-center mb-4">
            <h1 className="text-4xl font-bold text-blue-800">Medi</h1>
            <FaLink className="text-4xl text-blue-800 mx-2" />
            <h1 className="text-4xl font-bold text-green-600">Link</h1>
          </div>
          <p className="mb-4 text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam.
          </p>
          <p className="text-2xl font-bold mb-4 text-green-600">+91 8962420551</p>
          <p className="mb-4">Bhopal, M.P.</p>
          <p className="mb-4">medilink@gmail.com</p>
          <p className="mb-4">Mon - Sat: 8:00AM - 10:00PM</p>
        </div>

        {/* Center Section */}
        <div className="w-full md:w-1/3 mt-5 md:mt-0">
          <h2 className="text-2xl font-bold mb-4 text-blue-600">Latest News</h2>
          {/* News Item 1 */}
          <div className="flex mb-4">
            <img src="../image2.png" alt="News 1" className="w-20 h-20 object-cover rounded mr-2" />
            <div>
              <p className="text-gray-600">November 4th, 2024</p>
              <p>Duis Autem Vel Eum Tempor Invidunt Ut Labore Et</p>
            </div>
          </div>
          {/* News Item 2 */}
          <div className="flex mb-4">
            <img src="../image4.png" alt="News 2" className="w-20 h-20 object-cover rounded mr-2" />
            <div>
              <p className="text-gray-600">November 4th, 2024</p>
              <p>Duis Autem Vel Eum Tempor Invidunt Ut Labore Et</p>
            </div>
          </div>
          {/* News Item 3 */}
          <div className="flex mb-4">
            <img src="../image5.png" alt="News 3" className="w-20 h-20 object-cover rounded mr-2" />
            <div>
              <p className="text-gray-600">November 4th, 2024</p>
              <p>Duis Autem Vel Eum Tempor Invidunt Ut Labore Et</p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/3 mt-5 md:mt-0">
          <div className="w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093043!2d144.96315791561677!3d-37.81421797975159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf0727dd95fcdb934!2sFederation+Square!5e0!3m2!1sen!2sau!4v1510918912321"
              width="100%"
              height="200"
              title="Location"
              className="rounded"
            ></iframe>
          </div>
          <p className="text-lg text-green-600 font-bold mt-7">Accepted Payment Methods</p>
          <div className="flex space-x-3 justify-center mt-4">
            <SiVisa className="text-4xl text-blue-800 hover:text-red-600" />
            <SiCirrusci className="text-4xl text-blue-800 hover:text-red-600" />
            <PiPaypalLogoFill className="text-4xl text-blue-800 hover:text-red-600" />
            <FaAmazonPay className="text-4xl text-blue-800 hover:text-red-600" />
            <FaEbay className="text-4xl text-blue-800 hover:text-red-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
