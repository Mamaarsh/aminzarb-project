"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation , Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import example1 from "../../../public/image/instance1.png";
import example2 from "../../../public/image/instance2.png";
import example3 from "../../../public/image/instance3.png";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import WorkCart from "@/app/-template/WorkCart";

export default function SwiperServices() {
  const items = [
    {
      img: example1,
      caption: "طراحی رابط کاربری برندینگ فروشگاه ModeLine",
    },
    {
      img: example2,
      caption: "طراحی وب‌سایت فروشگاهی Atelier Studio",
    },
    {
      img: example3,
      caption: "طراحی رابط کاربری Nova Agency",
    },
    {
      img: example3,
      title: "ModeLine",
      caption: "طراحی رابط کاربری برندینگ فروشگاه",
    },
  ];

  return (
    <div className="max-w-[90%] mx-auto relative py-10 px-4">
      <div className="absolute -left-15 top-1/2 z-10">
        <button className="swiper-button-prev bg-[#F1E9F4] shadow-lg w-[62px] h-[62px] rounded-full p-2">
          <GoChevronLeft size={24} className="text-[#000000]" />
        </button>
      </div>
      <div className="absolute -right-15 top-1/2 z-10 ">
        <button className="swiper-button-next bg-[#F1E9F4] shadow-lg w-[62px] h-[62px] rounded-full p-2">
          <GoChevronRight size={24} className="text-[#060202]" />
        </button>
      </div>

      <Swiper
        modules={[Navigation , Pagination]}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        spaceBetween={30}
        slidesPerView={3}
        loop={true}
        className="w-full"
      >
        {items.map((item, index) => (
          <SwiperSlide key={index}>
            <WorkCart imageSrc={item.img} title={item.caption} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
