import React from "react";
import Image from "next/image";
import { Card, CardContent } from "../../../components/ui/card";
import { AnimatedSection } from "../../../components/AnimatedSection";
import { programs } from "../data";

export const ProgramsSection = (): JSX.Element => (
  <>
    <AnimatedSection className="relative px-4 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-20 md:py-24 max-w-[1400px] mx-auto">
      <div className="flex items-start">
        <div className="w-2.5 h-2.5 bg-[#4da8df] rounded-[5px] mr-4 mt-2"></div>
        <div className="w-full">
          <h2 className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-[#003a5d] text-4xl">
            Programs
          </h2>
          <div className="flex justify-between items-end w-full">
            <p className="[font-family:'Matter-Light',Helvetica] font-light text-black text-base mt-6 max-w-[509px]">
              Lorem Ipsum has been the industry's standard dummy text ever since
              the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book.
            </p>
            <div className="flex justify-end mt-8">
              <div className="flex items-center">
                <span className="[font-family:'Matter-Regular',Helvetica] text-[#003a5d] text-[15px]">
                  Read More
                </span>
                <img
                  className="w-7 h-[7px] ml-2"
                  alt="Arrow"
                  src="/arrow-2.svg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10 mt-10 lg:mt-16">
        {programs.map((program, index) => (
          <Card
            key={index}
            className="w-full h-[320px] lg:h-[380px] rounded-[10px] overflow-hidden relative"
          >
            <Image
              src={program.image}
              alt={`${program.name} Program`}
              fill
              className="object-cover"
              loading="lazy"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-[#00000054]"></div>
            <CardContent className="absolute bottom-0 left-0 right-0 text-center p-6 z-10">
              <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-white text-[28px]">
                {program.name}
              </h3>
              <p className="[font-family:'Matter-Light',Helvetica] font-light text-white text-base mt-2">
                {program.slogan}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </AnimatedSection>
  </>
);
