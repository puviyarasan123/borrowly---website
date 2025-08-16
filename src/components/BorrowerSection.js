import React from "react";

const BorrowerSection = () => {
  return (
    <div className="space-y-8 text-left md:text-left">
      <div>
        <h3 className="text-lg font-bold">LOAN APPLICATION</h3>
        <p className="text-gray-500 text-sm sm:text-base">
          Apply for loans quickly and securely. Choose from personal,
          education, business, or home loans.
        </p>
        <button className="mt-3 flex items-center justify-center md:justify-start gap-2 text-black font-medium">
          <span className="w-6 h-6 flex items-center justify-center border rounded-full">
            →
          </span>
          Apply Now
        </button>
      </div>

      <div>
        <h3 className="text-lg font-bold">EMI CALCULATOR</h3>
        <p className="text-gray-500 text-sm sm:text-base">
          Plan your repayments before borrowing. Calculate monthly EMIs instantly.
        </p>
        <button className="mt-3 flex items-center justify-center md:justify-start gap-2 text-black font-medium">
          <span className="w-6 h-6 flex items-center justify-center border rounded-full">
            →
          </span>
          CALCULATE EMI
        </button>
      </div>
    </div>
  );
};

export default BorrowerSection;
