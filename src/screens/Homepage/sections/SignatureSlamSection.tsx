import React from "react";
import { AnimatedSection } from "../../../components/AnimatedSection";
import { connectivityItems } from "../data";

export const SignatureSlamSection = (): JSX.Element => (
  <AnimatedSection className="grid grid-cols-1 lg:grid-cols-2">
    <div className="bg-gradient-to-br from-[rgba(0,58,93,1)] to-[rgba(23,57,49,1)] p-8 sm:p-12 lg:p-16">
      <p className="[font-family:'Matter-Light',Helvetica] font-light text-white text-xl lg:text-[25px]">
        Launching
      </p>
      <h2 className="[font-family:'Matter-Regular',Helvetica] font-normal text-white text-3xl lg:text-[40px] mt-4">
        Signature Slam Academy
        <br />
        hunter Valley
      </h2>

      <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-white text-xl lg:text-[25px] mt-10 lg:mt-16">
        SSA Connectivity
      </h3>

      <div className="mt-8 space-y-5 lg:space-y-6">
        {connectivityItems.map((item, index) => (
          <div key={index} className="flex items-center">
            <img
              className="w-5 h-5 flex-shrink-0"
              alt="Icon"
              src={
                index === 3
                  ? "/ion-golf-outline-4.svg"
                  : "/ion-golf-outline.svg"
              }
            />
            <div className="flex items-center ml-4 lg:ml-6 min-w-0 flex-1">
              <p className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-white text-sm lg:text-base whitespace-nowrap">
                {item.name}
              </p>
              <div className="flex-1 mx-2 min-w-[12px]">
                <img className="h-px w-full" alt="Line" src="/line-11.svg" />
              </div>
              <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-white text-sm lg:text-base whitespace-nowrap">
                {item.distance}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <img
      src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80"
      className="object-cover w-full h-[300px] sm:h-[400px] lg:h-full"
      alt="Academy Image"
    />
  </AnimatedSection>
);
