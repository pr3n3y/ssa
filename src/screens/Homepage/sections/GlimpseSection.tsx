import React from "react";
import { AnimatedSection } from "../../../components/AnimatedSection";

export const GlimpseSection = (): JSX.Element => (
  <AnimatedSection className="relative px-16 py-24 max-w-[1400px] mx-auto">
    <div className="flex items-start">
      <div className="w-2.5 h-2.5 bg-[#4da8df] rounded-[5px] mr-4 mt-2"></div>
      <div>
        <h2 className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-[#003a5d] text-4xl">
          A Glimpse of Excellence
        </h2>
        <p className="[font-family:'Matter-Light',Helvetica] font-light text-black text-base mt-6 max-w-[585px]">
          Lorem Ipsum has been the industry's standard dummy text ever since the
          1500s.
        </p>
      </div>
    </div>

    <div className="flex justify-between mt-16 gap-x-16">
      <img
        src="/glimpse-1.png"
        className="w-1/3 object-cover rounded-xl"
        alt="Excellence Image 1"
      />
      <img
        src="/glimpse-2.png"
        className="w-2/3 object-cover"
        alt="Excellence Image 2"
      />
    </div>

    <div className="flex justify-end mt-4">
      <div className="flex items-center">
        <span className="[font-family:'Matter-Regular',Helvetica] text-[#003a5d] text-[15px]">
          View All
        </span>
        <img className="w-7 h-[7px] ml-2" alt="Arrow" src="/arrow-2.svg" />
      </div>
    </div>
  </AnimatedSection>
);
