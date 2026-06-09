import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

import kite from "../../images/kite.png";
import consoleImg from "../../images/console.png";
import googlePlay from "../../images/googlePlayBadge.svg";
import appStore from "../../images/appstoreBadge.svg";

export default function ProductPage() {
  return (
    <div>
      <Hero />

      {/* Left Section - Kite */}
      <LeftSection
        imageUrl={kite}
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, elegant UI, and more. Enjoy the Kite experience seamlessly on Android and iOS."
        tryDemo="#"
        learnMore="#"
        googlePlay={googlePlay}
        appStore={appStore}
      />

      {/* Right Section - Console */}
      <RightSection
        imageUrl={consoleImg}
        productName="Console"
        productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        tryDemo="#"
        learnMore="#"
      />

      <Universe />
    </div>
  );
}
