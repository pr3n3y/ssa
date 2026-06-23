import React from "react";
import { Separator } from "../../../components/ui/separator";
import { AnimatedSection } from "../../../components/AnimatedSection";

export const TestimonialSection = (): JSX.Element => (
  <AnimatedSection className="relative h-[450px] overflow-hidden bg-gradient-to-br from-[#e9edf0] to-[#f8f9fb]">
    <img
      className="w-full h-full object-cover absolute inset-0 z-0"
      alt="Background"
      src="/about-us.svg"
    />
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-start pt-[110px]">
      <div className="max-w-4xl px-6">
        <p className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-white lg:text-4xl text-lg [35px] leading-[1.35] text-center">
          &apos;&apos; We have created an environment ideal for building craft.
          Our goal is to be recognized as the best tennis performance centre in
          the world. &quot;
        </p>
        <Separator className="w-full h-px bg-white mt-10" />
        <div className="mt-8 text-left">
          <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-white lgtext-2xl">
            John Doe
          </h3>
          <p className="[font-family:'Matter-Regular',Helvetica] text-white text-base mt-2">
            Chairman
          </p>
        </div>
      </div>
    </div>
  </AnimatedSection>
);