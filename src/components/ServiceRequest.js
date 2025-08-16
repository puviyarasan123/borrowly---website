import React from "react";
import serviceImg from "../components/service.png"; // replace with your asset

const ServiceRequest = () => {
  return (
    <section className="p-6 sm:p-8 md:p-12 bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-10 items-center text-center md:text-left">
      {/* Left Content */}
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">
          Fast. Reliable. Financial Help!
        </h2>

        <h3 className="text-base sm:text-lg font-medium mb-2">Service Request</h3>

        <p className="text-gray-600 mb-2 text-sm sm:text-base">
          For support, contact us at{" "}
          <a
            href="mailto:service@elthorenergy.com"
            className="text-blue-600 underline"
          >
            service@elthorenergy.com
          </a>{" "}
          or call <span className="font-medium">+91 96060 45890</span>
        </p>

        <p className="text-gray-600 mb-6 text-sm sm:text-base">
          Our team ensures quick loan processing and instant customer
          support, so you get the funds you need without delays.
        </p>

        <button className="px-5 py-2 sm:px-6 sm:py-3 bg-black text-white rounded-md hover:bg-gray-800 text-sm sm:text-base">
          Book Service Now
        </button>
      </div>

      {/* Right Image */}
      <div className="flex justify-center">
        <img
          src={serviceImg}
          alt="Customer Support"
          className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-lg shadow-lg object-cover"
        />
      </div>
    </section>
  );
};

export default ServiceRequest;
