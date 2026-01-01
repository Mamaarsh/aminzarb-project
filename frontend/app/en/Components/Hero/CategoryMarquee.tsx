"use client";
import { motion } from "framer-motion";
import { VscDeviceCameraVideo } from "react-icons/vsc";
import { TbCube } from "react-icons/tb";
import { FiMonitor } from "react-icons/fi";
import { FaFigma } from "react-icons/fa";
import { SiAdobephotoshop } from "react-icons/si";
import { IoMdBook } from "react-icons/io";
import { TbSeo } from "react-icons/tb";


const categories = [
  {
    name: "Content production",
    Logo: <VscDeviceCameraVideo size={26} strokeWidth={1} className="text-[#7B399A]" />,
  },
  {
    name: "Brand strategy",
    Logo: <TbCube size={26}  strokeWidth={3} className="text-[#7B399A]" />,
  },
  {
    name: "Web design",
    Logo: <FiMonitor size={26} strokeWidth={3} className="text-[#7B399A]"/>,
  },
  {
    name: "UI/UX design",
    Logo: <FaFigma size={26} strokeWidth={10} className="text-[#7B399A]"/>,
  },
  {
    name: "Graphic design",
    Logo: <SiAdobephotoshop size={26} strokeWidth={0.5} className="text-[#7B399A]"/>,
  },
  {
    name: "Brand book",
    Logo: <IoMdBook size={26} strokeWidth={10} className="text-[#7B399A]"/>,
  },
  {
    name: "SEO",
    Logo: <TbSeo size={28} strokeWidth={2} className="text-[#7B399A]"/>,
  },
];
export default function CategoryMarquee() {
  return (
      <motion.div
        className="flex gap-4 whitespace-nowrap"
        animate={{ x: ["0%", "50%"] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
    >
      {categories.concat(categories).map((cat, i) => (
        <div
          key={i}
          className="px-9 py-4 rounded-[32px] font-medium text-2xl bg-[#ffffff] text-[#4B4B4B] shadow-[0px_3px_7px_rgba(0,0,0,0.25)] whitespace-nowrap flex items-center gap-5 hover:scale-105 transition-transform duration-300 cursor-pointer"
        >
          {cat.name}
          {cat.Logo}
        </div>
      ))}
    </motion.div>
  );
}
