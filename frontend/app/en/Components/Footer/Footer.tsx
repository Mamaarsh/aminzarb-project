import Image from "next/image";
import React from "react";
import Logo from "../../../../public/image/logo.png";
import Container from "../Container";
import { FiPhone } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { RiTelegram2Line } from "react-icons/ri";
import { SlArrowDown } from "react-icons/sl";

function FooterEnglish() {
  return (
    <div className="mt-60">
      {/* rounded the top of footer */}
      <div className="bg-[#31173E] rounded-t-[64px] w-full h-[600px] text-white">
        <Container>
          {/* the top of footer section */}
          <div className="py-24 flex flex-row-reverse items-start">
            <div className="flex flex-col gap-4 max-w-[500px]">
              <div className="flex flex-row-reverse items-center ">
                <Image src={Logo} alt="Logo" className="w-17 h-20 p-2.5" />
                <div className="flex flex-col items-end gap-1">
                  <span className="text-2xl font-semibold text-left">
                    Amin Ol-Zarb Branding Company
                  </span>
                  <span className="text-[20px]">
                    A safe choice for your business
                  </span>
                </div>
              </div>

              <div className="pt-7 flex flex-row-reverse items-center gap-6 ">
                <div className="bg-[#B78657] rounded-full h-[150px] w-8" />
                <span className="text-[20px] text-left">
                  Amin Al-Zarb Branding Group combines creativity and strategy
                  to help businesses create a lasting and impactful identity. We
                  partner with brands to transform new ideas into distinctive
                  experiences for the future
                </span>
              </div>
            </div>
            {/* the middle of the footer */}
            <div className="flex flex-col gap-5 pt-3 w-full">
              <div className="flex items-center gap-80 self-center">
                <span className="font-medium text-[20px]">
                  Contact Infomation
                </span>
                <span className="font-medium text-[20px]">Links</span>
              </div>

              <div className="bg-[#EFE5F2] h-[1px] mx-8" />
              <div className="self-center flex items-start gap-56">
                <div className="flex items-center gap-2">
                  <span className="text-[20px]">021-42252479+</span>
                  <FiPhone size={24} />
                </div>

                <div className="pr-12">
                  <ul className="flex flex-col gap-6 items-end">
                    <li className="text-[20px] text-[#ffffff]/70">About us</li>
                    <li className="text-[20px] text-[#ffffff]/70">
                      Contact us
                    </li>
                    <li className="text-[20px] text-[#ffffff]/70">Services</li>
                    <li className="text-[20px] text-[#ffffff]/70">Projects</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/* the bottom of the footer */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5 justify-center">
              <div className="bg-[#EFE5F2] h-[1px] w-full ml-6" />
              <span className="text-[20px] w-[250px]">:How to contact us</span>
            </div>
            <div className="flex flex-row-reverse items-center justify-between w-full pl-8">
              <div className="flex items-center gap-4">
                <Link href={"#"}>
                  <RiTelegram2Line
                    size={56}
                    className="bg-[#b785574a] p-3 rounded-full text-white"
                  />
                </Link>
                <Link href={"#"}>
                  <FaInstagram
                    size={56}
                    className="bg-[#b785574a] p-3 rounded-full text-white"
                  />
                </Link>
                <Link href={"#"}>
                  <FaWhatsapp
                    size={56}
                    className="bg-[#b785574a]  p-3 rounded-full text-white"
                  />
                </Link>
              </div>

              <div className="flex items-center gap-6 text-[20px]">
                <span>ENGLISH</span>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default FooterEnglish;
