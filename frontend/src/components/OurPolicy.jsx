import React from "react";
import CurrencyExchangeRoundedIcon from "@mui/icons-material/CurrencyExchangeRounded";
import OfflinePinIcon from "@mui/icons-material/OfflinePin";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

const OurPolicy = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center sm:text-sm md:text-base text-gray-700 py-20">
      <div>
        <CurrencyExchangeRoundedIcon className="text-black mb-3" />
        <p className="font-semibold">Easy Exchange Policy</p>
        <p className="text-gray-400">We offer hassle free exchange policy</p>
      </div>
      <div>
        <OfflinePinIcon className="text-black mb-3" />
        <p className="font-semibold">7 Days Return Policy</p>
        <p className="text-gray-400">We provide 7 days free return policy</p>
      </div>
      <div>
        <SupportAgentIcon className="text-black mb-3" />
        <p className="font-semibold">Best customer support</p>
        <p className="text-gray-400">We provide 24/7 customer support</p>
      </div>
    </div>
  );
};

export default OurPolicy;
