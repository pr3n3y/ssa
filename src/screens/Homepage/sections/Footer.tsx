import React from "react";
import { Separator } from "../../../components/ui/separator";
import { Facebook, Instagram, Linkedin, Mail, Phone, Twitter } from "lucide-react";
import { footerLinks } from "../data";

export const Footer = (): JSX.Element => (
  <footer className="pt-16">
    <div className="grid grid-cols-[30%,70%] gap-8 px-16 mx-auto max-w-[1400px]">
      <div className="flex justify-center items-center">
        <img
          className="w-[150px] h-[107px] object-cover"
          alt="SSA Logo"
          src="/SSA-logo.png"
        />
      </div>

      <div className="w-full">
        <div className="grid grid-cols-5 space-10 gap-10">
          {footerLinks.map((section, index) => (
            <div key={index}>
              <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-black text-lg hover:text-gray-600 cursor-pointer">
                {section}
              </p>
            </div>
          ))}
        </div>

        <Separator className="my-8" />
        <div className="flex justify-between items-start w-full">
          <div className="space-y-4">
            <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-[#002f50] text-xl mb-6">
              Signature Slam Academy
            </h3>
            <div className="flex items-center">
              <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-black text-base">
                30 Wills Hill Road, Lovedale, Nsw
              </p>
            </div>
            <div className="flex items-center">
              <Phone className="w-5 h-5 mr-2" />
              <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-black text-base">
                + 91 5642589752
              </p>
            </div>
            <div className="flex items-center">
              <Mail className="w-5 h-5 mr-2" />
              <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-black text-base">
                info@ssagroup.com
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="[font-family:'Matter-Medium',Helvetica] font-medium text-[#002f50] text-xl mb-6">
              Connect with us
            </h3>
            <div className="flex space-x-4">
              <Facebook />
              <Twitter />
              <Instagram />
              <Linkedin />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-[#002f50] mt-16 py-2.5 px-16 flex justify-between items-center">
      <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-white text-[13px]">
        Terms And&nbsp;&nbsp;Condition
      </p>
      <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-white text-[13px]">
        © 2023 all rights reserved www.signatureslamacademy.com
      </p>
      <p className="[font-family:'Matter-Regular',Helvetica] font-normal text-white text-[13px]">
        Privacy Policy
      </p>
    </div>
  </footer>
);
