import React from "react";

const SupportSection = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 p-6 sm:p-8 bg-gray-50 text-left">
      {/* Apply for a Loan */}
      <div className="pb-6 border-b md:border-b-0 md:pb-0">
        <h3 className="font-semibold text-base">APPLY FOR A LOAN</h3>
        <p className="text-gray-400 text-sm mt-2 leading-relaxed">
          Submit your application online in minutes. <br />
          Keep track of your application. <br />
          Get loans in minutes.
        </p>
        <button className="mt-2 flex items-center gap-2 text-black font-semibold text-sm uppercase">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 md:h-5 md:w-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          CALCULATE THE INTEREST RATE
        </button>
      </div>

      {/* Get the Support You Need */}
      <div className="pb-6 border-b md:border-b-0 md:pb-0">
        <h3 className="font-semibold text-base">GET THE SUPPORT YOU NEED</h3>
        <p className="text-gray-600 text-sm mt-2 leading-relaxed">
          If you need assistance regarding Loans call us at <br />
          <span className="font-medium">
            080 4132 9075 (Landline) or +91 96060 45890 (Cell Phone),
          </span>
          <br />
          or write to us at <span className="text-blue-600 underline">service@elthorenergy.com</span>.
        </p>
        <p className="text-gray-400 text-sm mt-3 leading-relaxed">
          Toll free time is from <span className="font-semibold">9:00 am to 6:00 pm</span> <br />
          Monday to Saturday
        </p>
      </div>

      {/* 24/7 Section */}
      <div>
        <h3 className="font-semibold text-base">24/7</h3>
        <p className="text-gray-600 text-sm mt-2 leading-relaxed">
          #617, 1st Floor, 80 Feet Road, 6th Block, Koramangala, <br />
          Bangalore, India – 560095.
        </p>
        <button className="mt-2 flex items-center gap-2 text-black font-semibold text-sm uppercase">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 md:h-5 md:w-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          TERMS AND CONDITIONS
        </button>
      </div>
    </section>
  );
};

export default SupportSection;
