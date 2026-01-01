import React from "react";
import Container from "../Container";
import Button from "../Button";
import { GoArrowUpLeft, GoArrowUpRight } from "react-icons/go";
import Image from "next/image";
import BrandBookSvg from "../../../../public/image/BrandBook.svg";
import bgBrand from "../../../../public/image/Rectangle20.png";
import LogoBrand from "../../../../public/image/AOZ.png";
import BrandBook1 from "../../../../public/image/brandBook1.png";
import BrandBook2 from "../../../../public/image/brandBook2.png";
import BrandBook3 from "../../../../public/image/brandBook3.png";
import BrandBook4 from "../../../../public/image/brandBook4.png";
import BrandBook5 from "../../../../public/image/brandBook5.png";
import BrandBook6 from "../../../../public/image/brandBook6.png";
import Assist from "../Assist/Assist";

function BrandBook() {
  return (
    <div className="relative pt-10 pb-[150px] w-full overflow-hidden">
      <div className="absolute left-[-300px] bottom-0 w-[557px] h-[557px] rounded-full border-[6px] border-[#9560AE]/39 -z-10" />
      <Container>
        <div className="flex flex-row-reverse items-center justify-between px-4 mb-10">
          <div className="flex flex-col items-end gap-4 ">
            <div className="flex items-center gap-3 px-3">
              <Image
                src={BrandBookSvg}
                alt="services"
                className="w-[28px] h-[28px] md:w-[32px] md:h-[32px]"
              />
              <h2 className="text-[28px] md:text-[32px]  font-medium text-[#331240]">
                Brandbook
              </h2>
            </div>
            <p className="text-[20px] md:text-[24px] px-3 font-light text-[#331240]/80">
              Exclusive brandbooks designed for our clients
            </p>
          </div>
          <div>
            <Button
              variant="main-orange-hover"
              className="flex items-center gap-4"
            >
              <GoArrowUpRight size={25} className="stroke-1" />
              See All
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-10 grid-rows-8 gap-6 max-h-[850px] z-0">
          <div className="col-span-4 row-span-3 col-start-1 row-start-1 rounded-2xl relative ">
            <Image
              src={bgBrand}
              alt="BgBrand"
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 flex flex-col justify-center px-9 py-5 rounded-2xl">
              <Image
                src={LogoBrand}
                alt="Logo"
                className="h-full object-cover absolute top-0 left-[-30px]"
              />
              <div className="flex items-center gap-4">
                <div className="bg-[#9560AE] w-[8px] rounded-full h-[50px] " />
                <div className="flex flex-col items-start">
                  <span className="text-2xl font-bold">برند: آرمان استایل</span>
                  <span className="text-[#6B6A6A] text-base">
                    تاریخ: اردیبهشت ۱۴۰۳
                  </span>
                </div>
              </div>
              <p className="text-lg mt-4 mb-10">
                برای برند آرمان استایل، برندبوکی جامع طراحی کردیم که شامل
                <span className="text-[#4A225C] bg-[#B18BC4]/29">
                  {" "}
                  لوگو، پالت رنگی، تایپوگرافی و قواعد استفاده از هویت بصری{" "}
                </span>
                است. این پروژه با هدف ایجاد یک هویت منسجم و قابل ‌تشخیص برای
                ارتباطات آینده برند اجرا شد.
              </p>
            </div>
          </div>
          <div className="col-span-6 row-span-5 col-start-5 row-start-1 ">
            <Image
              src={BrandBook1}
              alt="BrandBook1"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="col-span-2 row-span-2 col-start-1 row-start-4">
            <Image
              src={BrandBook2}
              alt="BrandBook1"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="col-span-2 row-span-2 col-start-3 row-start-4">
            <Image
              src={BrandBook3}
              alt="BrandBook1"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="col-span-3 row-span-3 col-start-1 row-start-6">
            <Image
              src={BrandBook4}
              alt="BrandBook1"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="col-span-3 row-span-3 col-start-4 row-start-6 ">
            <Image
              src={BrandBook5}
              alt="BrandBook1"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="col-span-4 row-span-3 col-start-7 row-start-6">
            <Image
              src={BrandBook6}
              alt="BrandBook1"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </Container>
      <div className="absolute w-[30vw] h-[30vw] min-w-[100px] bottom-[150px] left-[-3vw] rounded-full opacity-80 blur-[100px] z-[-1] bg-[#e1d1e7]" />
      <div className="mt-36">
        <Assist />
      </div>
    </div>
  );
}

export default BrandBook;
