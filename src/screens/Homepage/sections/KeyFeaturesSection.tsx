import React from "react";
import { AnimatedSection } from "../../../components/AnimatedSection";
import { keyFeatures } from "../data";

export const KeyFeaturesSection = (): JSX.Element => (
  <AnimatedSection className="relative px-4 sm:px-8 lg:px-16 py-12 md:py-16 lg:py-24 max-w-[1400px] mx-auto">
    <div className="flex items-start">
      <div className="w-2.5 h-2.5 bg-[#4da8df] rounded-[5px] mr-4 mt-2"></div>
      <div>
        <h2 className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-[#003a5d] text-3xl lg:text-4xl">
          Key Features
        </h2>
        <p className="[font-family:'Matter-Light',Helvetica] font-light text-black text-base mt-6 max-w-[585px]">
          Lorem Ipsum has been the industry's standard dummy text ever since the
          1500s.
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-6 lg:gap-y-8 mt-10 lg:mt-16">
      {keyFeatures.map((feature, index) => (
        <div key={index} className="flex justify-start items-start">
          <img
            className="w-[21px] h-[11px] mt-3 mr-4 flex-shrink-0"
            alt="Arrow"
            src="/arrow-13.svg"
          />
          <p className="[font-family:'Matter-Light',Helvetica] font-light text-black text-sm lg:text-base max-w-[447px]">
            {feature}
          </p>
        </div>
      ))}
    </div>
  </AnimatedSection>
);
