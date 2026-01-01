"use client";
import React from "react";
import Container from "../Container";
import ScrollDivAnime from "../ScrollAnimeDiv";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import brand1 from "../../../../public/image/brand1.png";
import brand2 from "../../../../public/image/brand2.png";
import brand3 from "../../../../public/image/brand3.png";
import brand4 from "../../../../public/image/brand4.png";
import brand5 from "../../../../public/image/brand5.png";

const brands = [brand1, brand2, brand3, brand4, brand5, brand5];

function Brands() {
  return (
    <div className=" relative pt-40 pb-64 overflow-hidden">
      <Container>
        <ScrollDivAnime
          text="Brands that trusted us"
          className="text-[20px] md:text-[24px]"
          widthLeft={1}
          widthRight={1}
        />
        <div className="w-full mx-auto py-12">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={2}
            loop={true}
            autoplay={{ delay: 2000 }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 5 },
            }}
            className="flex items-center"
          >
            {brands.map((logo, idx) => (
              <SwiperSlide key={idx} className="flex justify-center pb-10">
                <Image
                  src={logo}
                  alt={`logo-${idx}`}
                  className="w-[255px] h-[200px] object-contain"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
      <div className="absolute w-[20vw] h-[20vw] min-w-[100px] bottom-[50px] left-[1vw] rounded-full opacity-70 blur-[100px] z-[-1] bg-[#f4eef6]" />
    </div>
  );
}

export default Brands;
