import React from "react";
import { AnimatedSection } from "../../../components/AnimatedSection";
import { professionals } from "../data";

export const ProfessionalsSection = (): JSX.Element => (
  <AnimatedSection className="relative px-4 sm:px-8 lg:px-16 py-12 md:py-16 lg:py-24 max-w-[1400px] mx-auto">
    <div className="flex flex-wrap items-start gap-4">
      <div className="flex items-start">
        <div className="w-2.5 h-2.5 bg-[#4da8df] rounded-[5px] mr-4 mt-2"></div>
        <div>
          <h2 className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-[#003a5d] text-3xl lg:text-4xl">
            Meet our professionals
          </h2>
          <p className="[font-family:'Matter-Light',Helvetica] font-light text-black text-base mt-6 max-w-[418px]">
            Lorem Ipsum has been the industry's standard dummy text ever since the
            1500s,
          </p>
        </div>
      </div>

      <div className="ml-auto flex items-center">
        <span className="[font-family:'Matter-Regular',Helvetica] text-[#003a5d] text-[15px]">
          View All
        </span>
        <img className="w-7 h-[7px] ml-2" alt="Arrow" src="/arrow-2.svg" />
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mt-10 lg:mt-16">
      {professionals.map((professional, index) => (
        <div key={index}>
          <img
            className="w-full aspect-square object-cover rounded-lg"
            alt={professional.name}
            src={professional.image}
          />
          <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-[#003a5d] text-xl lg:text-[25px] text-center mt-4 lg:mt-6">
            {professional.name}
          </h3>
          <p className="[font-family:'Matter-LightItalic',Helvetica] font-light italic text-black text-sm lg:text-base text-center mt-1 lg:mt-2">
            {professional.title}
          </p>
        </div>
      ))}
    </div>
  </AnimatedSection>
);
