"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import Logo from "../../public/image/logo.png";
import Container from "../Container";
import Link from "next/link";
import Button from "../Button";
import { SlArrowDown } from "react-icons/sl";
import { addLangToUrl, baseUrl } from "../../utils/index";
import { usePathname, useRouter } from "next/navigation";

interface NavItem {
  unique_id: string;
  name: string;
  department_name: string;
}

const NavClass =
  "font-light text-[16px] px-3 py-1 hover:bg-[#B18BC4]/13 rounded-lg hover:border-2 hover:border-[#622E7B]/25";

function Navbar() {
  const [isNav, SetIsNav] = useState(true);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const router = useRouter();
  const pathname = usePathname();
  const servicesRef = useRef<HTMLDivElement | null>(null);
  const worksRef = useRef<HTMLDivElement | null>(null);
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchNavItems = async () => {
      try {
        const res = await fetch(`${baseUrl}/services/`);
        const data = await res.json();
        console.log(data);

        setNavItems(data);
      } catch (error) {
        console.error("خطا در دریافت داده‌های navbar:", error);
      }
    };
    fetchNavItems();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const insideServices = servicesRef.current?.contains(target);
      const insideWorks = worksRef.current?.contains(target);
      const insideLang = langRef.current?.contains(target);

      // If the click is outside all dropdown areas, close menus
      if (!insideServices && !insideWorks && !insideLang) {
        setOpen(false);
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const groupedNav = navItems.reduce<Record<string, NavItem[]>>((acc, item) => {
    if (!acc[item.department_name]) acc[item.department_name] = [];
    acc[item.department_name].push(item);
    return acc;
  }, {});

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
    if (typeof window === "undefined") return;
    const currentPath = window.location.pathname + window.location.search + window.location.hash;
    const newUrl = addLangToUrl(currentPath, newLang);
    console.log("toggleLang ->", { currentPath, newUrl });
    try {
      router.push(newUrl);
      setTimeout(() => {
        if (window.location.pathname !== newUrl && !window.location.pathname.startsWith(newUrl)) {
          window.location.assign(newUrl);
        }
      }, 250);
    } catch (e) {
      window.location.assign(newUrl);
    }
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
          <div className="Login max-lg:hidden flex items-center gap-[24px]">
            <Button variant="main">حساب کاربری</Button>
              <div className="relative inline-block" ref={langRef}>
              <Button
                onClick={() => toggleMenu("lang")}
                variant="gray"
                className="flex items-center gap-2"
              >
                <SlArrowDown size={12} className="text-[#555]" />
                <span>{locale === "fa" ? "FA" : "EN"}</span>
              </Button>
              {openMenu === "lang" && (
                <div className="absolute left-[-20px] mt-7 w-36 h-32 rounded-3xl bg-white shadow-lg p-2">
                  <button
                    onClick={() => toggleLang("fa")}
                    className={`block w-full text-left cursor-pointer px-3 py-2 rounded-2xl ${locale === "fa" ? "bg-[#7B399A] text-white mt-4" : "text-black mt-4"
                      }`}
                  >
                    Farsi
                  </button>
                  <button
                    onClick={() => toggleLang("en")}
                    className={`block w-full text-left cursor-pointer px-3 py-2 rounded-2xl ${locale === "en" ? "bg-[#7B399A] text-white mt-2" : "text-black mt-2"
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
              <div className="relative" ref={servicesRef} >
                <Link
                  href="#"
                  onMouseEnter={() => {setOpen(true) , setOpenMenu("services")}}
                  className="text-[20px] text-[#555555] font-medium flex items-center gap-2 cursor-pointer"
                >
                  <SlArrowDown size={10} className="text-[#555555]" />
                  خدمات
                </Link>

                {(open && openMenu == "services") && (
                  <div className="absolute right-0 mt-10 w-[900px] bg-white rounded-3xl shadow-2xl p-6 z-50">
                    <div className="grid grid-cols-5 gap-6 text-right">
                      {Object.entries(groupedNav).map(([department_name, items]) => (
                        <div key={department_name} className="flex flex-col gap-2">
                          <h3 className="font-medium text-[16px] border-b-2 border-[#7B399A] inline-block pb-2.5 mb-4">
                            {department_name}
                          </h3>
                          {items.map((item) => (
                            <Link
                              onClick={() => setOpenMenu(null)}
                              key={item.unique_id}
                              href={`/services/${item.unique_id}`}
                              className={NavClass}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="relative" ref={worksRef}>
                <Link
                  className="text-[20px] flex items-center font-medium text-[#555555] gap-2 cursor-pointer " 
                  href={"/portfolio"}
                  onMouseEnter={() => {setOpen(true) , setOpenMenu("works")}}
                  >
                  <SlArrowDown size={10} className="text-[#555555]" />
                  نمونه کارها
                </Link>
                {(open && openMenu == "works") && (
                  <div className="absolute right-0 mt-10 w-[200px] bg-white rounded-3xl shadow-2xl p-4 z-50">
                    <div className="flex flex-col items-start justify-center gap-3.5">
                      <Link href={"#"} className={`${NavClass} font-normal w-full`}>
                        خدمات وبسایت
                      </Link>
                      <Link href={"#"} className={`${NavClass} font-normal w-full`}>
                        خدمات گرافیکی
                      </Link>
                      <Link href={"#"} className={`${NavClass} font-normal w-full`}>
                        برندینگ
                      </Link>
                      <Link href={"#"} className={`${NavClass} font-normal w-full`}>
                        تولیدمحتوا
                      </Link>
                    </div>
                  </div>
                )}
              </div>
              <Link
                className="text-[20px] flex items-center font-medium text-[#555555] gap-2 cursor-pointer"
                href={"/blog"}
              >
                بلاگ های ما
              </Link>
              <Link
                className="text-[20px] flex items-center font-medium text-[#555555] gap-2 cursor-pointer"
                href={"/aboutUs"}
              >
                درباره ما
              </Link>
              <Link
                className="text-[20px] flex items-center font-medium text-[#555555] gap-2 cursor-pointer"
                href={"/contect"}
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