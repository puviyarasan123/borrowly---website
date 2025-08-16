import React from "react";

const BorrowAgentSection = () => {
  return (
    <div className="space-y-8 text-left md:text-left">
      <div>
        <h3 className="text-lg font-bold">LOAN VERIFICATION & APPROVAL</h3>
        <p className="text-gray-500 text-sm sm:text-base">
          Manage and verify borrower applications. <br />
          Approve the Borrower Application.
        </p>
        <button className="mt-3 flex items-center justify-center md:justify-start gap-2 text-black font-medium">
          <span className="w-6 h-6 flex items-center justify-center border rounded-full">
            →
          </span>
          Verify Applications
        </button>
      </div>

      <div>
        <h3 className="text-lg font-bold">LOAN TRACKING & REPORTS</h3>
        <p className="text-gray-500 text-sm sm:text-base">
          Stay updated with borrower repayments. Monitor disbursed loans.
        </p>
        <button className="mt-3 flex items-center justify-center md:justify-start gap-2 text-black font-medium">
          <span className="w-6 h-6 flex items-center justify-center border rounded-full">
            →
          </span>
          VIEW REPORTS
        </button>
      </div>
    </div>
  );
};

export default BorrowAgentSection;
