import Image from "next/image";
import React from "react";
import Logo from "../../public/image/logo.png";
import Container from "../Container";
import { FiPhone } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { RiTelegram2Line } from "react-icons/ri";
import { SlArrowDown } from "react-icons/sl";

function Footer() {
  return (
    <div className="mt-60">
      {/* rounded the top of footer */}
      <div className="bg-[#31173E] rounded-t-[64px] w-full h-[600px] text-white">
        <Container>
          {/* the top of footer section */}
          <div className="py-24 flex items-start">
            <div className="flex flex-col gap-4">
              <div className="flex flex-row items-center ">
                <Image src={Logo} alt="Logo" className="w-17 h-20 p-2.5" />
                <div className="flex flex-col items-start gap-1">
                  <span className="text-2xl font-semibold">
                    مجموعه برندینگ امین الضرب
                  </span>
                  <span className="text-[20px]">
                    انتخابی مطمئن برای کسب و کار شما
                  </span>
                </div>
              </div>

              <div className="pt-7 flex items-center gap-6 max-w-[476px]">
                <div className="bg-[#B78657] rounded-full h-[110px] w-5" />
                <span className="text-[20px]">
                  مجموعه برندینگ امین الضرب با ترکیب خلاقیت و استراتژی، به
                  کسب‌وکارها کمک می‌کند تا هویتی ماندگار و اثرگذار بسازند. ما
                  همراه برندها هستیم تا ایده‌های نو را به تجربه‌ای متمایز برای
                  آینده تبدیل کنیم
                </span>
              </div>
            </div>
            {/* the middle of the footer */}
            <div className="flex flex-col gap-5 pt-3 w-full">
              <div className="flex items-center gap-60 self-center">
                <span className="font-medium text-[20px]">دسترسی سریع</span>
                <span className="font-medium text-[20px]">اطلاعات تماس</span>
              </div>

              <div className="bg-[#EFE5F2] h-[1px] mx-8" />
              <div className="self-center flex items-start gap-56">
                <div className="pr-12">
                  <ul className="flex flex-col gap-6 items-start">
                    <li className="text-[20px]">درباره ما</li>
                    <li className="text-[20px]">تماس با ما</li>
                    <li className="text-[20px]">خدمات ما</li>
                    <li className="text-[20px]">نمونه کار ها</li>
                  </ul>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[20px]">021-42252479+</span>
                  <FiPhone size={24} />
                </div>
              </div>
            </div>
          </div>
          {/* the bottom of the footer */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5 justify-center  ">
              <span className="text-[20px] w-[150px]">راه ارتباطی با ما :</span>
              <div className="bg-[#EFE5F2] h-[1px] w-full ml-8" />
            </div>
            <div className="flex items-center justify-between w-full pl-8">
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
              <div>
                <span className="font-light text-[16px]">
                  تمامی حقوق این سایت متعلق به آژانس برندینگ امین الضرب می باشد
                </span>
              </div>

              <div className="flex items-center gap-6">
                <span>FARSI</span>
                <div className="flex items-center gap-2">
                  <SlArrowDown size={12} />
                  <span>FA</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default Footer;
