import React from "react";
import { AnimatedSection } from "../../../components/AnimatedSection";

const stats = [
  { value: "20", label: "courts" },
  { value: "12", label: "coaches" },
  { value: "17", label: "years" },
  { value: "10", label: "clubs" },
];

export const AboutSection = (): JSX.Element => (
  <AnimatedSection className="relative px-16 py-24 max-w-[1400px] mx-auto">
    <div
      aria-hidden
      className="absolute -top-12 -left-8 text-[22rem] font-black leading-none select-none pointer-events-none"
      style={{ color: "#A4C72E", opacity: 0.07 }}
    >
      A
    </div>

    <div className="text-center max-w-[801px] mx-auto">
      <p className="text-2xl text-black [font-family:'Matter-Regular',Helvetica] mb-16">
        To be the first venue in the world to have{" "}
        <span className="[font-family:'Matter-Bold',Helvetica] font-bold text-[#9eb341]">
          60 multi surface courts
        </span>{" "}
        <br />
        at one location and establish first one stop tennis academy <br />
        in the Asia Pacific producing grand slam champions.
      </p>
    </div>

    <div className="flex justify-center gap-8 mt-32 mb-14 relative z-10">
      {["About Us", "Coaches", "Vision", "Mission"].map((tab) => (
        <button
          key={tab}
          className={`text-2xl pb-2 transition-colors ${
            tab === "About Us"
              ? "text-gray-900 font-semibold border-b-2 border-gray-900"
              : "text-gray-400 hover:text-gray-700"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>

    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start relative z-10">
      <div>
        <h2 className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-[#003a5d] text-4xl text-left">
          About Us<span className="text-brand">•</span>
        </h2>
        <p className="[font-family:'Matter-Light',Helvetica] font-light text-black text-base mt-6 max-w-[509px]">
          To be the first venue in the world to have 60 multi surface courts at
          one location and establish first one stop tennis academy in the Asia
          Pacific producing grand slam champions.
        </p>

        <div className="flex gap-8 mt-8">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-5xl font-bold text-[#9eb341] [font-family:'Matter-Regular',Helvetica] ">{s.value}</p>
              <p className="text-2xl text-black [font-family:'Matter-Regular',Helvetica] ">{s.label}</p>
            </div>
          ))}
        </div>

        <a
          href="#"
          className="inline-block bg-brand text-white text-sm rounded-full px-7 py-2.5 hover:bg-[#8fb026] transition-colors"
        >
          Read More
        </a>
      </div>

      <div className="grid grid-cols-3 grid-rows-2 gap-3">
        <div className="relative h-56 rounded-xl overflow-hidden col-span-2 row-span-1">
          <img
            src="/about-us-1.png"
            alt="Tennis coaching"
            className="object-fill h-full w-full"
          />
        </div>
        <div className="relative h-56 rounded-xl overflow-hidden col-span-1 row-span-1 bg-red-500">
          <img
            src="/about-us-2.png"
            alt="Tennis player"
            className="object-fill h-full w-full"
          />
        </div>
        <div className="relative h-56 rounded-xl overflow-hidden col-span-1 row-span-1">
          <img
            src="/about-us-2.png"
            alt="Tennis courts"
            className="object-fill h-full w-full"
          />
        </div>
        <div className="relative h-56 rounded-xl overflow-hidden col-span-2 row-span-1">
          <img
            src="/about-us-1.png"
            alt="Training session"
            className="object-fill h-full w-full"
          />
        </div>
      </div>
    </div>

  </AnimatedSection>
);
