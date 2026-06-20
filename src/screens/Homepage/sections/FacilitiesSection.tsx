import React from "react";
import { Badge } from "../../../components/ui/badge";
import { AnimatedSection } from "../../../components/AnimatedSection";

export const FacilitiesSection = (): JSX.Element => (
  <AnimatedSection className="relative px-16 py-24">
    <div className="absolute h-[40%] inset-x-0 inset-y-[30%] w-full bg-gradient-to-br from-[rgba(0,47,80,1)] to-[rgba(23,57,49,1)]" />
    <div className="relative z-10">
      <div className="flex items-start max-w-[1400px] mx-auto">
        <div className="w-2.5 h-2.5 bg-[#4da8df] rounded-[5px] mr-4 mt-2"></div>
        <div>
          <h2 className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-[#003a5d] text-4xl">
            Facilities
          </h2>
          <p className="[font-family:'Matter-Light',Helvetica] font-light text-black text-base mt-6 max-w-[334px]">
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s,
          </p>
        </div>
      </div>

      <div className="flex justify-start items-center mt-16 gap-10 w-full max-w-[1400px] mx-auto">
        <div>
          <img className="object-cover" alt="Tennis" src="/tennis.png" />
          <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-white text-[28px] mt-6">
            Tennis
          </h3>
          <div className="flex mt-3 space-x-2">
            <Badge className="bg-white text-[#173931] rounded-[50px] px-4 py-1">
              <span className="[font-family:'Matter-Light',Helvetica] font-light text-[13px]">
                Gym
              </span>
            </Badge>
            <Badge className="bg-white text-[#173931] rounded-[50px] px-4 py-1">
              <span className="[font-family:'Matter-Light',Helvetica] font-light text-[13px]">
                4 Hard Courts
              </span>
            </Badge>
          </div>
          <p className="[font-family:'Matter-Light',Helvetica] font-light text-white text-base mt-6">
            Lorem Ipsum has been the industry's standard <br />
            dummy text ever since the 1500s,
          </p>
        </div>
        <div>
          <img
            className="object-cover"
            alt="Accommodation"
            src="/accomadition.png"
          />
          <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-white text-[28px] mt-6">
            Accommodation
          </h3>
          <div className="flex mt-3 space-x-2">
            <Badge className="bg-white text-[#173931] rounded-[50px] px-4 py-1">
              <span className="[font-family:'Matter-Light',Helvetica] font-light text-[13px]">
                5 Star Hotel
              </span>
            </Badge>
          </div>
          <p className="[font-family:'Matter-Light',Helvetica] font-light text-white text-base mt-6">
            Lorem Ipsum has been the industry's standard <br />
            dummy text ever since the 1500s,
          </p>
        </div>
      </div>

      <div className="flex justify-end items-center mt-16 gap-10 w-full z-10 max-w-[1400px] mx-auto">
        <div>
          <img className="object-cover" alt="Fitness" src="/fitness.png" />
          <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-[28px] mt-6">
            Fitness
          </h3>
          <div className="flex mt-3 space-x-2">
            <Badge className="bg-[#173931] text-white rounded-[50px] px-4 py-1">
              <span className="[font-family:'Matter-Light',Helvetica] font-light text-[13px]">
                Gym
              </span>
            </Badge>
            <Badge className="bg-[#173931] text-white rounded-[50px] px-4 py-1">
              <span className="[font-family:'Matter-Light',Helvetica] font-light text-[13px]">
                Fitness Room
              </span>
            </Badge>
          </div>
          <p className="[font-family:'Matter-Light',Helvetica] font-light text-base mt-6">
            Lorem Ipsum has been the industry's standard <br />
            dummy text ever since the 1500s,
          </p>
        </div>
        <div>
          <img className="object-cover" alt="Recovery" src="/recovery.png" />
          <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-[28px] mt-6">
            Recovery
          </h3>
          <div className="flex mt-3 space-x-2">
            <Badge className="text-white bg-[#173931] rounded-[50px] px-4 py-1">
              <span className="[font-family:'Matter-Light',Helvetica] font-light text-[13px]">
                SPA
              </span>
            </Badge>
            <Badge className="text-white bg-[#173931] rounded-[50px] px-4 py-1">
              <span className="[font-family:'Matter-Light',Helvetica] font-light text-[13px]">
                Pool
              </span>
            </Badge>
            <Badge className="text-white bg-[#173931] rounded-[50px] px-4 py-1">
              <span className="[font-family:'Matter-Light',Helvetica] font-light text-[13px]">
                Massage
              </span>
            </Badge>
          </div>
          <p className="[font-family:'Matter-Light',Helvetica] font-light text-base mt-6">
            Lorem Ipsum has been the industry's standard <br />
            dummy text ever since the 1500s,
          </p>
        </div>
      </div>
    </div>
  </AnimatedSection>
);
