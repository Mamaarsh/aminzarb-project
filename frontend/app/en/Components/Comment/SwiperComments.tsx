"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Comment from "./Comment";
import example from "../../../../public/image/example2.png";
import example2 from "../../../../public/image/example4.png";
import example3 from "../../../../public/image/example3.png";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";


function SwiperComments() {
  return (
    <div className="relative w-full max-w-6xl mx-auto py-8">
      {/* buttons */}
      <div className="absolute -left-20 top-1/2 z-10">
        <button className="swiper-button-prev bg-[#F1E9F4] shadow-lg w-[62px] h-[62px] rounded-full p-2">
          <GoChevronLeft size={24} className="text-[#000000]" /> 
        </button>
      </div>
      <div className="absolute -right-24 top-1/2 z-10 ">
        <button className="swiper-button-next bg-[#F1E9F4] shadow-lg w-[62px] h-[62px] rounded-full p-2">
          <GoChevronRight size={24} className="text-[#000000]" /> 
        </button>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        spaceBetween={30}
        slidesPerView={3}
        loop={true}
        className="py-5"
      >
        <SwiperSlide>
          <Comment
            title="Ali Hassani"
            subtitle="Manager of Behrooz Company"
            dec="I was very satisfied with Amin Al Zarb Complex I always entrust my projects to this complex and get excellent results. Thank you to the good team of Amin Zarb"
            Images={example}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Comment
            title="Mahsa Azizi"
            subtitle="Manager of Tak Avran Company"
            dec="I was very satisfied with Amin Al Zarb Complex I always entrust my projects to this complex and get excellent results. Thank you to the good team of Amin Zarb"
            Images={example2}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Comment
            title="AmirHossein Tolouee"
            subtitle="Manager of Tak Tak Company"
            dec="I was very satisfied with Amin Al Zarb Complex I always entrust my projects to this complex and get excellent results. Thank you to the good team of Amin Zarb"
            Images={example3}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Comment
            title="Ali Hassani"
            subtitle="Manager of Behrooz Company"
            dec="I was very satisfied with Amin Al Zarb Complex I always entrust my projects to this complex and get excellent results. Thank you to the good team of Amin Zarb"
            Images={example}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Comment
            title="Ali Hassani"
            subtitle="Manager of Behrooz Company"
            dec="I was very satisfied with Amin Al Zarb Complex I always entrust my projects to this complex and get excellent results. Thank you to the good team of Amin Zarb"
            Images={example}
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default SwiperComments;
