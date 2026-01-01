"use client";
import Image from "next/image";
import React, { useState } from "react";
import Logo from "../public/image/logo.png";
import Container from "./Container";
import Link from "next/link";
import Button from "./Button";
import { SlArrowDown } from "react-icons/sl";
import { addLangToUrl } from "../utils/index";
import { usePathname , useRouter } from "next/navigation";

const NavClass =
  "font-light text-[16px] px-3 py-1 hover:bg-[#B18BC4]/13 rounded-lg hover:border-2 hover:border-[#622E7B]/25";

function Navbar() {
  const [isNav, SetIsNav] = useState(true);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };
  const toggleNav = () => {
    SetIsNav(!isNav);
  };

  const isEnglish = pathname.startsWith("/en");
  const locale = isEnglish ? "en" : "fa";

  const toggleLang = (newLang: string) => {
    setOpen(false);
    const currentUrl = typeof window !== "undefined" ? window.location.href : "/";
    const newUrl = addLangToUrl(currentUrl, newLang);
    router.push(newUrl);
  };

  return (
    <Container>
      <div
        className={`${isNav
          ? "h-[88px] pl-5 rounded-[56px] mt-10 bg-navbar flex items-center shadow-[0px_2px_4px_rgba(0,0,0,0.25)]"
          : "bg-navbar mt-10 rounded-[56px]"
          }`}
      >
        <div className=" py-4 px-8 not-lg:w-full not-lg:flex not-lg:justify-between not-lg:items-center">
          <div>
            <Link href={"/"}>
              <Image
                className="rounded-2xl cursor-pointer"
                width={39}
                height={48}
                src={Logo}
                alt="Logo"
                priority
              />
            </Link>
          </div>
          <div
            onClick={toggleNav}
            className="lg:hidden flex flex-col justify-between w-[35px] h-[30px] mr-10"
          >
            <span className="h-[5px] w-full bg-div-white rounded-md"></span>
            <span className="h-[5px] w-full bg-div-white rounded-md"></span>
            <span className="h-[5px] w-full bg-div-white rounded-md"></span>
          </div>
        </div>
        <div className="flex flex-row-reverse items-center justify-between lg:w-full">
          <div className=" Login max-lg:hidden flex items-center gap-[24px] ">
            <Button variant="none-bg">ورود</Button>
            <Button variant="main">ثبت نام</Button>
            <div className="relative inline-block">
              <Button
                onClick={() => toggleMenu("lang")}
                variant="gray"
                className="flex items-center gap-2"
              >
                <SlArrowDown size={12} className="text-[#555]" />
                <span>{locale === "fa" ? "FA" : "EN"}</span>
              </Button>

              {/* Dropdown */}
              {openMenu === "lang" && (
                <div className="absolute left-[-20px] mt-7 w-36 h-32 rounded-3xl bg-white shadow-lg p-2">
                  <button
                    onClick={() => toggleLang("fa")}
                    className={`block text-left w-full cursor-pointer py-3 px-3 my-3 rounded-2xl font-medium text-[16px] ${
                      locale === "fa" ? "bg-[#AF87C2] text-white" : "text-black"
                    }`}
                  >
                    Farsi
                  </button>
                  <button
                    onClick={() => toggleLang("en")}
                    className={`block w-full text-left cursor-pointer px-3 py-2 rounded-2xl ${
                      locale === "en" ? "bg-[#AF87C2] text-white" : "text-black"
                    }`}
                  >
                    English
                  </button>
                </div>
              )}
            </div>
          </div>
          <div
            className={` ${isNav ? "hidden" : "flex"}
        lg:flex flex-col not-lg:w-full rounded-[56px] lg:flex-row gap-4 py-5 lg:gap-8 items-center
        bg-transparent`}
          >
            <>
              <Link
                className="text-[20px] flex items-center font-medium text-[#555555] gap-2 cursor-pointer"
                href={"/"}
              >
                صفحه اصلی
              </Link>
              <div className="relative">
                <Link
                  href={"#"}
                  onClick={() => toggleMenu("services")}
                  className="text-[20px] text-[#555555] font-medium flex items-center gap-2 cursor-pointer"
                >
                  <SlArrowDown size={10} className="text-[#555555]" />
                  خدمات
                </Link>
                {openMenu === "services" && (
                  <div className="absolute right-0 mt-10 w-[900px] bg-white rounded-3xl shadow-2xl p-6 z-50">
                    <div className="grid grid-cols-5 gap-6 text-right">
                      <div className="flex flex-col gap-2">
                        <h3 className="font-medium text-[16px] border-b-2 border-[#7B399A] inline-block pb-2.5 mb-4 ">
                          طراحی و توسعه وب
                        </h3>
                        <Link href="/services/uiux" className={NavClass}>
                          طراحی ui/ux
                        </Link>
                        <Link href="/services/website" className={NavClass}>
                          طراحی وبسایت
                        </Link>
                        <Link href="#" className={NavClass}>
                          تولید پنل‌های مدیریتی
                        </Link>
                        <Link href="#" className={NavClass}>
                          ساخت سیستم های منتزل محور
                        </Link>
                      </div>

                      <div className="flex flex-col gap-2">
                        <h3 className="font-medium text-[16px] border-b-2 border-[#7B399A] inline-block pb-2.5 mb-4 ">
                          هویت بصری
                        </h3>
                        <Link href="#" className={NavClass}>
                          طراحی کارت ویزیت و بروشور
                        </Link>
                        <Link href="#" className={NavClass}>
                          طراحی پترن
                        </Link>
                        <Link href="#" className={NavClass}>
                          طراحی محصول
                        </Link>
                        <Link href="#" className={NavClass}>
                          طراحی لوگو
                        </Link>
                        <Link href="#" className={NavClass}>
                          مسکات برند
                        </Link>
                        <Link href="#" className={NavClass}>
                          لوگوموشن
                        </Link>
                        <Link href="#" className={NavClass}>
                          پوسترهای تبلیغاتی
                        </Link>
                        <Link href="#" className={NavClass}>
                          طراحی ست اداری
                        </Link>
                        <Link href="#" className={NavClass}>
                          طراحی بیلبورد
                        </Link>
                        <Link href="#" className={NavClass}>
                          طراحی استوری بورد
                        </Link>
                        <Link href="#" className={NavClass}>
                          طراحی استیکر و ایموجی
                        </Link>
                        <Link href="#" className={NavClass}>
                          رنگ سازمانی
                        </Link>
                        <Link href="#" className={NavClass}>
                          هدایا تبلیغاتی
                        </Link>
                      </div>

                      <div className="flex flex-col gap-2">
                        <h3 className="font-medium text-[16px] border-b-2 border-[#7B399A] inline-block pb-2.5 mb-4 ">
                          استراتژی برند
                        </h3>
                        <Link href="#" className={NavClass}>
                          معرفی برند
                        </Link>
                        <Link href="#" className={NavClass}>
                          ساختار برند
                        </Link>
                        <Link href="#" className={NavClass}>
                          شعار برند
                        </Link>
                        <Link href="#" className={NavClass}>
                          تگ لاین
                        </Link>
                        <Link href="#" className={NavClass}>
                          نام برند
                        </Link>
                        <Link href="#" className={NavClass}>
                          مزیت‌های رقابتی برند
                        </Link>
                        <Link href="#" className={NavClass}>
                          اهداف و ارزش‌های برند
                        </Link>
                      </div>

                      <div className="flex flex-col gap-2">
                        <h3 className="font-medium text-[16px] border-b-2 border-[#7B399A] inline-block pb-2.5 mb-4 ">
                          فرهنگ و شخصیت برند
                        </h3>
                        <Link href="#" className={NavClass}>
                          شخصیت برند
                        </Link>
                        <Link href="#" className={NavClass}>
                          زبان برند
                        </Link>
                        <Link href="#" className={NavClass}>
                          روایت‌گری
                        </Link>
                        <Link href="#" className={NavClass}>
                          راهنمای بحران
                        </Link>
                        <Link href="#" className={NavClass}>
                          دستور زبان و قالب بندی
                        </Link>
                        <Link href="#" className={NavClass}>
                          دستورالعمل های ویراستاری
                        </Link>
                        <Link href="#" className={NavClass}>
                          لحن برند و چگونگی تعامل با بازار هدف
                        </Link>
                      </div>

                      <div className="flex flex-col gap-2">
                        <h3 className="font-medium text-[16px] border-b-2 border-[#7B399A] inline-block pb-2.5 mb-4 ">
                          محتوا و تبلیغات
                        </h3>
                        <Link href="#" className={NavClass}>
                          انیمیشن کوتاه برند
                        </Link>
                        <Link href="#" className={NavClass}>
                          ضبط ویدیوهای تبلیغاتی
                        </Link>
                        <Link href="#" className={NavClass}>
                          عکاسی محصولات و رویدادها
                        </Link>
                        <Link href="#" className={NavClass}>
                          تدوین ویدیوهای تبلیغاتی
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="relative">
                <Link
                  className="text-[20px] flex items-center font-medium text-[#555555] gap-2 cursor-pointer"
                  href={"/"}
                  onClick={() => toggleMenu("works")}
                >
                  <SlArrowDown size={10} className="text-[#555555]" />
                  نمونه کارها
                </Link>
                {openMenu === "works" && (
                  <div className="absolute right-0 mt-10 w-[200px] bg-white rounded-3xl shadow-2xl p-4 z-50">
                    <div className="flex flex-col items-start justify-center gap-3.5">
                      <Link href={"#"} className={`${NavClass} font-normal w-full`}>خدمات وبسایت</Link>
                      <Link href={"#"} className={`${NavClass} font-normal w-full`}>خدمات گرافیکی</Link>
                      <Link href={"#"} className={`${NavClass} font-normal w-full`}>برندینگ</Link>
                      <Link href={"#"} className={`${NavClass} font-normal w-full`}>تولیدمحتوا</Link>
                    </div>
                  </div>
                )}
              </div>
              <Link
                className="text-[20px] flex items-center font-medium text-[#555555] gap-2 cursor-pointer"
                href={"/"}
              >
                بلاگ های ما
              </Link>
              <Link
                className="text-[20px] flex items-center font-medium text-[#555555] gap-2 cursor-pointer"
                href={"/"}
              >
                درباره ما
              </Link>
              <Link
                className="text-[20px] flex items-center font-medium text-[#555555] gap-2 cursor-pointer"
                href={"/"}
              >
                تماس با ما
              </Link>
            </>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default Navbar;
