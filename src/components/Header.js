import React from "react";

const Header = () => {
  return (
    <header className="bg-white shadow-md p-6">
         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"></div>
      <div>
        <h1 className="text-2xl font-bold">BORROWLY – LET’S TALK FINANCE</h1>
        <p className="text-gray-500 text-sm mt-1">
          Need help with your loan applications, repayment queries, or account setup?<br />
          Our finance experts are here to guide you every step of the way.
        </p>
        <div className="relative mt-4 max-w-xs">
          {/* Search Icon */}
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="h-5 w-5 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
              />
            </svg>
          </div>

          {/* Input */}
          <input
            type="text"
            placeholder="Search Support"
            className="block w-full pl-10 pr-3 py-2 border rounded-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;