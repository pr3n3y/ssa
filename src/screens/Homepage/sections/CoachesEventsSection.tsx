import React from "react";
import { AnimatedSection } from "../../../components/AnimatedSection";

export const CoachesEventsSection = (): JSX.Element => (
  <AnimatedSection className="flex flex-col md:flex-row">
    <div
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="w-full md:w-1/2 bg-[#002f50] p-8 sm:p-12 lg:p-16 text-white"
    >
      <div className="flex items-center mb-6">
        <h2 className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-white text-3xl lg:text-4xl">
          Our Coaches
        </h2>
        <div className="w-2.5 h-2.5 bg-white rounded-[5px] ml-4"></div>
      </div>
      <p className="[font-family:'Matter-Light',Helvetica] font-light text-white text-base max-w-[334px]">
        Lorem Ipsum has been the industry's standard dummy text ever since the
        1500s,
      </p>
      <div className="flex items-center mt-8">
        <span className="[font-family:'Matter-Regular',Helvetica] text-white text-[15px]">
          Read More
        </span>
        <img className="w-7 h-[7px] ml-2" alt="Arrow" src="/arrow-2.svg" />
      </div>
    </div>

    <div className="w-full md:w-1/2 bg-[#91c8ec] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
      <div className="flex items-center mb-6">
        <h2 className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-[#003a5d] text-3xl lg:text-4xl">
          Events
        </h2>
        <div className="w-2.5 h-2.5 bg-[#4da8df] rounded-[5px] ml-4"></div>
      </div>
      <p className="[font-family:'Matter-Light',Helvetica] font-light text-black text-base max-w-[334px]">
        Lorem Ipsum has been the industry's standard dummy text ever since the
        1500s,
      </p>
      <div className="flex items-center mt-8">
        <span className="[font-family:'Matter-Regular',Helvetica] text-[#002f50] text-[15px]">
          Read More
        </span>
        <img
          className="w-7 h-[7px] ml-2"
          alt="Arrow"
          src="/arrow-2.svg"
        />
      </div>
      <img
        src="https://images.unsplash.com/photo-1542144612-1b1af75b1c7b?auto=format&fit=crop&w=500&h=500&q=80"
        className="w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] lg:w-[259px] lg:h-[261px] absolute bottom-0 right-0 object-cover"
        alt="Event Image"
      />
    </div>
  </AnimatedSection>
);
