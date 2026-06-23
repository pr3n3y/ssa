import React from "react";
import Image from "next/image";
import { Badge } from "../../../components/ui/badge";
import { AnimatedSection } from "../../../components/AnimatedSection";

const facilities = [
  {
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=500&q=80",
    title: "Tennis",
    badges: [{ label: "Gym", dark: false }, { label: "4 Hard Courts", dark: false }],
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    side: "left",
  },
  {
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=500&q=80",
    title: "Accommodation",
    badges: [{ label: "5 Star Hotel", dark: false }],
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    side: "left",
  },
  {
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=500&q=80",
    title: "Fitness",
    badges: [{ label: "Gym", dark: true }, { label: "Fitness Room", dark: true }],
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    side: "right",
  },
  {
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=80",
    title: "Recovery",
    badges: [{ label: "SPA", dark: true }, { label: "Pool", dark: true }, { label: "Massage", dark: true }],
    description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
    side: "right",
  },
];

export const FacilitiesSection = (): JSX.Element => (
  <AnimatedSection className="relative px-4 sm:px-8 lg:px-16 py-12 md:py-16 lg:py-24">
    <div className="absolute h-[40%] inset-x-0 inset-y-[30%] w-full bg-gradient-to-br from-[rgba(0,47,80,1)] to-[rgba(23,57,49,1)]" />
    <div className="relative z-10">
      <div className="flex items-start max-w-[1400px] mx-auto">
        <div className="w-2.5 h-2.5 bg-[#4da8df] rounded-[5px] mr-4 mt-2"></div>
        <div>
          <h2 className="[font-family:'Matter-SemiBold',Helvetica] font-semibold text-[#003a5d] text-3xl lg:text-4xl">
            Facilities
          </h2>
          <p className="[font-family:'Matter-Light',Helvetica] font-light text-black text-base mt-6 max-w-[334px]">
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s,
          </p>
        </div>
      </div>

      {/* Top row: Tennis + Accommodation */}
      <div className="flex flex-col sm:flex-row justify-start items-start mt-10 lg:mt-16 gap-8 lg:gap-10 w-full max-w-[1400px] mx-auto">
        {facilities.filter((f) => f.side === "left").map((f, i) => (
          <div key={i} className="w-full sm:w-[45%]">
            <div className="relative w-full lg:w-[400px] h-[220px] sm:h-[200px] lg:h-[350px] rounded-lg overflow-hidden">
              <Image
                src={f.image}
                alt={f.title}
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 640px) 100vw, 45vw"
              />
            </div>
            <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-white text-2xl lg:text-[28px] mt-4 lg:mt-6">
              {f.title}
            </h3>
            <div className="flex flex-wrap mt-3 gap-2">
              {f.badges.map((b) => (
                <Badge key={b.label} className="bg-white text-[#173931] rounded-[50px] px-4 py-1">
                  <span className="[font-family:'Matter-Light',Helvetica] font-light text-[13px]">{b.label}</span>
                </Badge>
              ))}
            </div>
            <p className="[font-family:'Matter-Light',Helvetica] font-light text-white text-base mt-4 lg:mt-6">
              {f.description}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom row: Fitness + Recovery */}
      <div className="flex flex-col sm:flex-row justify-end items-start mt-8 lg:mt-16 gap-8 lg:gap-10 w-full z-10 max-w-[1400px] mx-auto">
        {facilities.filter((f) => f.side === "right").map((f, i) => (
          <div key={i} className="w-full sm:w-[45%]">
            <div className="relative w-full lg:w-[400px] h-[220px] sm:h-[200px] lg:h-[350px] rounded-lg overflow-hidden">
              <Image
                src={f.image}
                alt={f.title}
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 640px) 100vw, 45vw"
              />
            </div>
            <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-2xl lg:text-[28px] mt-4 lg:mt-6">
              {f.title}
            </h3>
            <div className="flex flex-wrap mt-3 gap-2">
              {f.badges.map((b) => (
                <Badge key={b.label} className="bg-[#173931] text-white rounded-[50px] px-4 py-1">
                  <span className="[font-family:'Matter-Light',Helvetica] font-light text-[13px]">{b.label}</span>
                </Badge>
              ))}
            </div>
            <p className="[font-family:'Matter-Light',Helvetica] font-light text-base mt-4 lg:mt-6">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </AnimatedSection>
);
