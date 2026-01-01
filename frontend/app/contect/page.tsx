import Container from "@/Components/Container";
import Image from "next/image";
import React from "react";
import contectHead from "../../public/image/ContectHead.png";
import Submit from "../../public/vectors/submit.svg";
import ScrollDivAnime from "@/Components/ScrollAnimeDiv";
import { MdOutlineEmail, MdOutlineLocalPhone, MdOutlineLocationOn } from "react-icons/md";
import { PiTelegramLogoBold, PiTelegramLogoLight } from "react-icons/pi";
import { AiOutlineInstagram } from "react-icons/ai";
import { BsInstagram } from "react-icons/bs";
import Link from "next/link";

function page() {
  return (
    <div className="mt-24">
      <Container>
        <div className="bg-[#622E7B] rounded-3xl w-full flex items-center justify-between">
          <div className="flex flex-col items-start gap-5 px-11 py-14">
            <h1 className="font-semibold text-[48px] text-white">
              اطلاعات کاری برندینگ امین الضرب{" "}
            </h1>
            <h2 className="font-semibold text-[29px] text-[#CAAFD6]">
              برای ثبت درخواست ها و اطلاعات بیشتر با ما در ارتباط باشید
            </h2>
          </div>
          <div className="relative">
            <Image
              src={contectHead}
              alt="Main Image"
              width={200}
              height={300}
              unoptimized={true}
              className="w-[431px]"
            />

            <div className="absolute w-[200px] h-[150px] bg-[#D9D9D9] rounded-full blur-[120px] opacity-70 left-32 top-0 z-0" />
          </div>
        </div>

        <div className="my-20 bg-[#F1E9F4] h-[756px] rounded-2xl w-full flex justify-around items-center">
          <div className="flex flex-col items-start gap-4">
            <span className="text-[14px] text-[#555555] ">
              ما اینجاییم تا به کسب و کار شما کمک کنیم
            </span>
            <span className="font-semibold text-4xl flex flex-col items-start gap-2">
              درخواست خود را از مجموعه <br />
              <span className="text-[#622E7B] bg-[#d7c4e1] p-1 inline-block">
                برندینگ امین الضرب{" "}
              </span>
              مطرح کنید
            </span>
          </div>
          <div className="bg-[#F9F9F9] rounded-[10px] w-[500px] flex flex-col px-12">
            <div className="flex flex-col gap-5 pt-16 pb-6">
              <div className="flex flex-col gap-3">
                <label htmlFor="name">نام و نام خانوادگی :</label>
                <input
                  type="text"
                  id="name"
                  placeholder="مثال: علی عزیزی"
                  className="bg-[#F0F0F0] rounded-lg py-3 px-[18px] text-[#000000]/35"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label htmlFor="name">شماره تماس :</label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="مثال : 09123456789"
                  className="bg-[#F0F0F0] rounded-lg py-3 px-[18px]  text-[#000000]/35 border-4 border-[#7B399A]/48"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label htmlFor="name">ایمیل :</label>
                <input
                  type="text"
                  id="name"
                  placeholder="ایمیل خود را بنویسید"
                  className="bg-[#F0F0F0] rounded-lg py-3 px-[18px]  text-[#000000]/35"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label htmlFor="name">پیام :</label>
                <input
                  type="text"
                  id="name"
                  placeholder="پیام خود را بنویسید"
                  className="bg-[#F0F0F0] rounded-lg py-3 px-[18px]  text-[#000000]/35"
                />
              </div>
            </div>
            <div className="self-end pb-7">
              <button
                type="submit"
                className="bg-[#622E7B] text-white py-3 px-5 rounded-2xl flex items-center gap-10 "
              >
                <span className="text-[20px] font-semibold">ارسال</span>
                <Image
                  src={Submit}
                  alt="Submit"
                  className="h-[24px] w-[24px]"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="bg-[#7B399A] w-2 rounded-full h-[34px]" />
          <ScrollDivAnime
            text="اطلاعات مجموعه"
            widthLeft={1}
            widthRight={0}
            className="font-medium text-[32px]"
          />
        </div>

          <div className="px-4 mt-14">
            <div className="w-full flex items-center justify-around gap-9">
              {/* LEFT SIDE */}
              <div className="rounded-3xl flex flex-col gap-7 bg-[#F5F5F5]/44 px-8 py-10 shadow-md w-7/12 ">
                <div className="flex items-center w-full gap-3">
                  <span className="font-medium text-2xl">ایمیل رسمی:</span>
                  <div className="bg-[#9560AE]/70 h-[1px] flex-1" />
                  <Link
                    href="#"
                    target="_blank"
                    className="text-2xl text-[#303030]"
                  >
                    aminolzarbranding@gmail.com
                  </Link>
                  <MdOutlineEmail size={39} className="text-[#7B399A]" />
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-medium text-2xl">لینک تلگرام:</span>
                  <div className="bg-[#9560AE]/70 h-[1px] flex-1" />
                  <Link
                    href="https://t.me/aminolzarchanel"
                    target="_blank"
                    className="text-2xl text-[#303030]"
                  >
                    t.me/aminolzarchanel
                  </Link>
                  <PiTelegramLogoBold size={39} className="text-[#7B399A]" />
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-medium text-2xl">آدرس اینستاگرام:</span>
                  <div className="bg-[#9560AE]/70 h-[1px] flex-1" />
                  <Link
                    href="#"
                    target="_blank"
                    className="text-2xl text-[#303030]"
                  >
                    @aminolzarbrand
                  </Link>
                  <BsInstagram size={39} className="text-[#7B399A]" />
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-medium text-2xl">آدرس دفتر:</span>
                  <div className="bg-[#9560AE]/70 h-[1px] flex-1" />
                  <span className="text-2xl text-[#303030]">
                    ما بصورت ریموت در کنار شما هستیم...
                  </span>
                  <MdOutlineLocationOn size={39} className="text-[#7B399A]" />
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between  gap-3 rounded-2xl bg-[#F1E9F4]/60 text-[#31173E] px-8 py-4">
                  
                  <span className="font-medium text-2xl ">شماره ثابت مجموعه:</span>
                  <span className="text-2xl">09116789022</span>
                  <MdOutlineLocalPhone size={24} />
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F1E9F4]/60 text-[#31173E] px-8 py-4">
                  
                  <span className="font-medium text-2xl ">ساعت پاسخگویی </span>
                  <span className="text-2xl">۹ صبح تا ۱۸ - شنبه تا چهارشنبه</span>
                </div>

                <button className="mt-4 flex w-fit items-center gap-4 rounded-2xl bg-[#7B399A] px-6 py-3 text-[#FFFFFF] self-end text-2xl">
                  رفتن به صفحه نمونه کارها
                  <span className="text-lg">↗</span>
                </button>
              </div>
            </div>
          </div>
      </Container>
    </div>
  );
}

export default page;
