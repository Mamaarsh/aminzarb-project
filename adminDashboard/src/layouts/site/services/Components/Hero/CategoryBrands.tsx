"use client";
import React from "react";
import { motion } from "framer-motion";
import exampleImage from "../../public/image/example.png";
import Image, { StaticImageData } from "next/image";
import { GoArrowUpLeft } from "react-icons/go";

interface ICategotyBrands {
  image: string | StaticImageData;
  title: string;
  subtitle: string;
  link: string;
}

const categories: ICategotyBrands[] = [
  {
    image: exampleImage,
    title: "نمونه کار برند شما",
    subtitle: "ui/ux طراحی",
    link: "https://google.com",
  },
  {
    image: exampleImage,
    title: "نمونه کار برند شما",
    subtitle: "ui/ux طراحی",
    link: "https://google.com",
  },
  {
    image: exampleImage,
    title: "نمونه کار برند شما",
    subtitle: "ui/ux طراحی",
    link: "https://google.com",
  },
  {
    image: exampleImage,
    title: "نمونه کار برند شما",
    subtitle: "ui/ux طراحی",
    link: "https://google.com",
  },
  {
    image: exampleImage,
    title: "نمونه کار برند شما",
    subtitle: "ui/ux طراحی",
    link: "https://google.com",
  },
  {
    image: exampleImage,
    title: "نمونه کار برند شما",
    subtitle: "ui/ux طراحی",
    link: "https://google.com",
  },
  {
    image: exampleImage,
    title: "نمونه کار برند شما",
    subtitle: "ui/ux طراحی",
    link: "https://google.com",
  },
  {
    image: exampleImage,
    title: "نمونه کار برند شما",
    subtitle: "ui/ux طراحی",
    link: "https://google.com",
  },
  {
    image: exampleImage,
    title: "نمونه کار برند شما",
    subtitle: "ui/ux طراحی",
    link: "https://google.com",
  },
];

function CategoryBrands() {
  return (
    <motion.div
      className="flex gap-5 whitespace-nowrap"
      animate={{ x: ["50%", "0%"] }}
      transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
    >
      {categories.map((cat, index) => (
        <div
          key={index}
          className="relative w-[325px] h-[330px] rounded-[24px] overflow-hidden flex-shrink-0"
        >
          <Image
            src={cat.image}
            alt={cat.title}
            fill
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <div className="flex flex-col items-end justify-center">
                <span className="font-semibold text-[20px]">{cat.title}</span>
                <span className="font-semibold text-[16px] text-[#D6CEE6]">
                  {cat.subtitle}
                </span>
              </div>
              <div className="w-[2px] h-[27px] bg-[#ffffff] rounded-full"  />
            </div>
            <a href={cat.link} target="_blank" rel="noopener noreferrer">
              <div className="bg-white p-3 rounded-full text-black">
                <GoArrowUpLeft
                  size={28}
                  className="text-[#523360]"
                  strokeWidth={2}
                />
              </div>
            </a>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

export default CategoryBrands;
