import React from "react";
import BorrowerSection from "./BorrowerSection";
import BorrowAgentSection from "./BorrowAgentSection";

const BorrowerAgentSection = () => {
  return (
    <section className="p-6 sm:p-8">
      {/* Section Titles */}
      <div className="grid grid-cols-2 border-b mb-6">
        <h2 className="text-center font-semibold pb-2 border-b-2 border-black text-sm sm:text-base">
          Borrower
        </h2>
        <h2 className="text-center font-semibold pb-2 text-gray-500 text-sm sm:text-base">
          Borrow Agents
        </h2>
      </div>

      {/* Content */}
      <div className="flex flex-col md:grid md:grid-cols-2 gap-8">
        {/* On mobile: Borrower first, then BorrowAgent */}
        <div>
          <BorrowerSection />
          {/* Show BorrowAgent right after Borrower on mobile */}
          <div className="md:hidden mt-6">
            <BorrowAgentSection />
          </div>
        </div>

        {/* On desktop: BorrowAgent in second column */}
        <div className="hidden md:block">
          <BorrowAgentSection />
        </div>
      </div>
    </section>
  );
};

export default BorrowerAgentSection;
