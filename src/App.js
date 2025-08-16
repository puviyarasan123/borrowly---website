import React from "react";
import Header from "./components/Header";
import Support from "./components/SupportSection";
import BorrowerAgentSection from "./components/BorrowerAegntSection";
import MobileApp from "./components/MobileApp";
import ServiceRequest from "./components/ServiceRequest";
import Footer from "./components/Footer";


function App() {
  return (
    <div className="font-sans">
      <Header />
      <Support />
      <BorrowerAgentSection />
      <MobileApp />
      <ServiceRequest />
      <Footer />
    </div>
  );
}

export default App;
