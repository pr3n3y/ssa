import React from "react";
import { Separator } from "../../../components/ui/separator";
import { Facebook, Instagram, Linkedin, Mail, Phone, Twitter } from "lucide-react";
import { footerLinks } from "../data";

export const Footer = (): JSX.Element => (
  <footer className="pt-10 lg:pt-16">
    <div className="grid grid-cols-1 md:grid-cols-[30%,70%] gap-8 px-4 sm:px-8 lg:px-16 mx-auto max-w-[1400px]">
      <div className="flex justify-center md:justify-center items-center">
        <img
          className="w-[100px] h-[72px] lg:w-[150px] lg:h-[107px] object-cover"
          alt="SSA Logo"
          src="/SSA-logo.png"
        />
      </div>

      <div className="w-full">
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-10">
          {footerLinks.map((section, index) => (
            <div key={index}>
              <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-black text-base lg:text-lg hover:text-gray-600 cursor-pointer">
                {section}
              </p>
            </div>
          ))}
        </div>

        <Separator className="my-6 lg:my-8" />
        <div className="flex flex-col sm:flex-row justify-between items-start w-full gap-6 sm:gap-0">
          <div className="space-y-3 lg:space-y-4">
            <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-[#002f50] text-lg lg:text-xl mb-4 lg:mb-6">
              Signature Slam Academy
            </h3>
            <div className="flex items-center">
              <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-black text-sm lg:text-base">
                30 Wills Hill Road, Lovedale, Nsw
              </p>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 lg:w-5 lg:h-5 mr-2 flex-shrink-0" />
              <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-black text-sm lg:text-base">
                + 91 5642589752
              </p>
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 lg:w-5 lg:h-5 mr-2 flex-shrink-0" />
              <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-black text-sm lg:text-base">
                info@ssagroup.com
              </p>
            </div>
          </div>
          <div className="space-y-3 lg:space-y-4">
            <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-[#002f50] text-lg lg:text-xl mb-4 lg:mb-6">
              Connect with us
            </h3>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5" />
              <Twitter className="w-5 h-5" />
              <Instagram className="w-5 h-5" />
              <Linkedin className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-[#002f50] mt-10 lg:mt-16 py-2.5 px-4 sm:px-8 lg:px-16 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
      <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-white text-[11px] lg:text-[13px]">
        Terms And&nbsp;&nbsp;Condition
      </p>
      <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-white text-[11px] lg:text-[13px] text-center">
        © 2023 all rights reserved www.signatureslamacademy.com
      </p>
      <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-white text-[11px] lg:text-[13px]">
        Privacy Policy
      </p>
    </div>
  </footer>
);
