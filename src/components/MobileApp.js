import React from "react";
import mobileImg from "../components/mobile.png"; // adjust path if needed

const MobileApp = () => {
  return (
    <section className="p-6 sm:p-8 md:p-12 bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-10 items-center text-center md:text-left">
      {/* Image */}
      <div className="flex justify-center">
        <img
          src={mobileImg}
          alt="Mobile App"
          className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-lg shadow-lg object-cover"
        />
      </div>

      {/* Content */}
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold mb-3">Borrowly Mobile App</h2>

        <p className="text-gray-600 mb-4 text-sm sm:text-base">
          <strong>Mobile Support Info</strong>
          <br />
          Manage your loans, make repayments, track your credit score,
          and chat with customer support — all from your phone.
        </p>

        <p className="text-gray-600 mb-6 text-sm sm:text-base">
          <strong>Quick Smart App Access</strong>
          <br />
          Manage your Loans, EMI, and services via the Borrowly Smart App.
        </p>

        <button className="px-5 py-2 sm:px-6 sm:py-3 bg-black text-white rounded-md hover:bg-gray-800 text-sm sm:text-base">
          Download Now
        </button>
      </div>
    </section>
  );
};

export default MobileApp;
