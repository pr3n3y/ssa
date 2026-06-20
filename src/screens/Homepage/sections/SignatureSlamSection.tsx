import React from "react";
import { AnimatedSection } from "../../../components/AnimatedSection";
import { connectivityItems } from "../data";

export const SignatureSlamSection = (): JSX.Element => (
  <AnimatedSection className="grid grid-cols-2">
    <div className="bg-gradient-to-br from-[rgba(0,58,93,1)] to-[rgba(23,57,49,1)] p-16">
      <p className="[font-family:'Matter-Light',Helvetica] font-light text-white text-[25px]">
        Launching
      </p>
      <h2 className="[font-family:'Matter-Regular',Helvetica] font-normal text-white text-[40px] mt-4">
        Signature Slam Academy
        <br />
        hunter Valley
      </h2>

      <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-white text-[25px] mt-16">
        SSA Connectivity
      </h3>

      <div className="mt-8 space-y-6">
        {connectivityItems.map((item, index) => (
          <div key={index} className="flex items-center">
            <img
              className="w-5 h-5"
              alt="Icon"
              src={
                index === 3
                  ? "/ion-golf-outline-4.svg"
                  : "/ion-golf-outline.svg"
              }
            />
            <div className="flex items-center ml-6">
              <p className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-white text-base">
                {item.name}
              </p>
              <div className="flex-1 mx-2">
                <img className="h-px w-full" alt="Line" src="/line-11.svg" />
              </div>
              <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-white text-base">
                {item.distance}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <img
      src="/acadamyImage.png"
      className="object-cover w-full h-full"
      alt="Academy Image"
    />
  </AnimatedSection>
);
