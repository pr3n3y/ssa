import React from "react";
import { Button } from "../../../components/ui/button";
import { Separator } from "../../../components/ui/separator";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../../../components/ui/navigation-menu";
import { navItems } from "../data";

// Brand olive-green used for the right-rail labels and scroll arrow.
const BRAND_GREEN = "#9ec73a";

const RailLabel = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <div
    className="flex items-center gap-2 justify-end text-[12px] font-bold tracking-[1px] whitespace-nowrap"
    style={{ color: BRAND_GREEN }}
  >
    <span className="text-[13px] -tracking-[2px]">&laquo;</span>
    {children}
  </div>
);

export const HeroSection = (): JSX.Element => (
  <div className="relative w-[100vw] h-[776px]">
    <img
      className="w-[100vw] h-full object-cover"
      alt="Ezgif"
      src="/ezgif-1.svg"
    />

    <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,47,80,0.55)] via-[rgba(0,58,93,0.10)] to-transparent">
      {/* ---------- Top bar ---------- */}
      <div className="flex justify-between items-center px-16 py-10">
        <img
          className="w-[60px] h-[38px] object-cover"
          alt="SSA Logo"
          src="/ssa-logo03-1.svg"
        />

        <NavigationMenu>
          <NavigationMenuList className="flex gap-7">
            {navItems.map((item, index) => (
              <NavigationMenuItem key={index}>
                <NavigationMenuLink className="font-normal text-white text-[13px]">
                  {item}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* search pill (matches the empty rounded field in the design) */}
        <div className="w-[112px] h-[22px] rounded-[50px] border border-white/70 bg-white/0" />
      </div>

      {/* ---------- Hero copy ---------- */}
      <div className="flex flex-col items-center mt-24">
        <h1 className="[font-family:'Matter-Bold',Helvetica] text-center text-white text-[18px] font-bold tracking-[7.20px]">
          SSA HUNTER VALLEY
        </h1>

        <div className="mt-10 text-center">
          <h2 className="[font-family:'Matter-Light',Helvetica] text-white text-[50px] font-light leading-normal">
            Grow Your Game with the <br />
            <span className="[font-family:'Matter-Bold',Helvetica] font-bold">
              Professionals
            </span>
          </h2>
          <Separator className="w-[387px] h-0.5 mx-auto mt-8 bg-white" />
        </div>

        {/* values bar with inline bullet dots */}
        <div className="mt-10 w-[638px] h-[35px] flex items-center justify-center bg-gradient-to-r from-[rgba(78,169,223,0)] via-[rgba(0,58,93,0.85)] to-[rgba(78,169,223,0)]">
          <div className="flex items-center text-white text-[17px] font-medium tracking-[5px]">
            ADOPT
            <span className="inline-block w-2 h-2 rounded-full bg-white mx-[22px]" />
            NURTURE
            <span className="inline-block w-2 h-2 rounded-full bg-white mx-[22px]" />
            DELIVER
          </div>
        </div>

        <Button
          variant="outline"
          className="mt-12 rounded-[50px] border-[0.5px] border-white bg-transparent text-white text-[13px] h-[45px] w-[140px] hover:bg-white/10"
        >
          Register Now
        </Button>
      </div>

      {/* ---------- Right rail: weather / matches / score ---------- */}
      <div className="absolute right-6 top-0 h-full">
        <div className="absolute right-0 top-[290px]">
          <RailLabel>WEATHER</RailLabel>
        </div>

        <div className="absolute right-0 top-[314px] w-[196px] h -[74px] rounded-[2px] px-[14px] py-[10px] grid grid-cols-[1fr_auto] items-center gap-x-[10px] bg-[rgba(124,142,56,0.62)] backdrop-blur-[2px]">
          <div className="col-span-2 text-[12px] font-semibold text-white mb-0.5">
            Hunter Valley
          </div>
          <div className="text-white text-[34px] font-bold leading-none">
            19<sup className="text-[14px] font-semibold align-super">°C</sup>
          </div>
          <div className="text-left text-white">
            <div className="text-[13px] font-bold">Weather</div>
            <div className="text-[11px] opacity-90 mt-0.5">Saturday, 8 pm</div>
          </div>
        </div>

        <div className="absolute right-0 top-[408px]">
          <RailLabel>ONGOING MATCHES</RailLabel>
        </div>

        <div className="absolute right-0 top-[446px]">
          <RailLabel>SCORE</RailLabel>
        </div>
      </div>

      {/* ---------- Scroll arrow ---------- */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <svg width="12" height="40" viewBox="0 0 12 40" fill="none">
          <line x1="6" y1="0" x2="6" y2="32" stroke={BRAND_GREEN} strokeWidth="1.4" />
          <path
            d="M1 28l5 6 5-6"
            stroke={BRAND_GREEN}
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  </div>
);