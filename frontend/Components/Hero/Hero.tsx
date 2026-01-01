import React from "react";
import HeroImage from "../../public/image/Buildings.png";
import tick from "../../public/vectors/tick.svg";
import Image from "next/image";
import rocket from "../../public/vectors/rocket.svg";
import Button from "../Button";
import { HiMiniArrowSmallLeft } from "react-icons/hi2";
import neshanak from "../../public/image/neshanak.png";
import CategoryMarquee from "./CategoryMarquee";
import CategoryBrands from "./CategoryBrands";
import build from "../../public/image/Buildings (1).png";
import Link from "next/link";

function Hero() {
  return (
    <div className="relative w-full flex flex-col items-center min-h-[calc(100vh-80px)] -mt-[80px]">
      <Image
        src={build}
        alt="Hero Background"
        fill
        className="object-cover object-top"
        priority
      />
      <div className="pt-[200px] flex flex-col items-center w-full gap-8 mx-auto xl:px-[80px] lg:px-12 md:px-8 sm:px-4 px-2">
        <span className="font-medium text-2xl bg-[#E2CFBC]/20 text-[#B78657] px-6 py-2.5 rounded-4xl">
          مجموعه برندینگ امین الضرب
        </span>
        <h1 className="text-[56px] font-bold w-[800px] text-center text-shadow-[0px_4px_4.6px_rgba(128,83,164,0.39)]">
          ســـاخت بـــــــــــــــرندهای آماده آیـــــــنده با ایده های{" "}
          <span className="text-[#7B399A]">نــــو و خـــــــلاقانـــه</span>
        </h1>
        <div className="flex items-start gap-[54px]">
          <div className="w-[280px] h-[150px] bg-[#ffffff] flex flex-col items-start justify-center pr-[27px] py-[32px] shadow-[-15px_15px_1px_rgba(0,0,0,0.25)] rounded-[32px] relative">
            <Image
              sizes="43"
              src={tick}
              alt="tick"
              className=" absolute right-[-15px] top-[-15px]"
            />
            <span className="font-medium text-[24px] text-[#7B399A]">
              رضایت مشتریان
            </span>
            <span className="font-medium text-[36px]">
              ۱۰<span className="text-[#7B399A]">/</span>۱۰
            </span>
          </div>

          <div className="flex flex-col items-center gap-8">
            <span className="text-[24px] font-light text-center">
              با ترکیب خلاقیت و استراتژی، برند شما را برای فردا می‌ســازیم؛{" "}
              <br />
              .تا همیشه یک قدم جلــوتر از رقــبا باشید
            </span>
            <div className="relative">
              <Link href='/services'>
                <Button
                  variant="main-orange"
                  className="text-[26px] pr-[40px] font-semibold flex items-center gap-4"
                >
                  مشاهده خدمات
                  <HiMiniArrowSmallLeft size={37} />
                </Button>
              </Link>
              <Image
                src={neshanak}
                alt="neshanak"
                className="absolute right-[-60px] bottom-[-85px]"
              />
            </div>
          </div>

          <div className="w-[280px] h-[150px] bg-[#ffffff] flex flex-col items-end justify-center pl-[27px] py-[32px] shadow-[15px_15px_1px_rgba(0,0,0,0.25)] rounded-[32px] relative">
            <Image
              sizes="43"
              src={rocket}
              alt="tick"
              className=" absolute left-[-15px] top-[-15px]"
            />
            <span className="font-medium text-[24px] text-[#7B399A]">
              پــروژه آماده شده
            </span>
            <span className="font-medium text-[36px]">
              <span className="text-[#7B399A]">+</span> ۱۵۰
            </span>
          </div>
        </div>
      </div>
      <div className="relative w-full overflow-hidden bg-transparent py-4 mt-24">
        <CategoryMarquee />
      </div>
      <div className="relative w-full overflow-hidden py-10 ">
        <CategoryBrands />
      </div>
    </div>
  );
}

export default Hero;
