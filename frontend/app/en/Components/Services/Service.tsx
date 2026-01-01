import React from "react";
import { GoArrowUpLeft, GoArrowUpRight } from "react-icons/go";

interface IServies {
  title: string;
  subtitle: string;
}

function Service({ title, subtitle }: IServies) {
  return (
    <div className="group flex-1">
      <div className="rounded-[24px] p-[2px] bg-gradient-to-r from-[#3F2D48] to-[#9560AE] w-full group-hover:bg-none group-hover:p-0">
        <div className="rounded-[22px] bg-white relative p-8 pr-12 pt-11  min-h-[200px]  transition-all duration-300 group-hover:bg-[#9560AE] group-hover:text-white group-hover:shadow-md group-hover:rounded-3xl">


          <div className="flex items-center gap-6 mr-30 text-left">
            <div className="flex flex-col items-end gap-2 transition-all duration-300">
              <h3 className="group-hover:text-[30px] text-[28px] not-md:text-[24px] font-semibold text-[#331240] group-hover:text-white ">
                {title}
              </h3>
              <p className="text-[18px] font-light  text-[#7B399A]/70 leading-tight group-hover:text-white">
                {subtitle}
              </p>
            </div>
            <div className="h-[108px] border-r-[10px] border-[#C490E2] rounded-full" />
          </div>

          <div className="absolute top-6 right-6 p-4 rounded-full bg-[#E9D8F6] transition-all duration-300 group-hover:bg-[#7B399A] cursor-pointer">
            <GoArrowUpRight
              size={40}
              className="text-[#523360] stroke-1 transition-all duration-300 group-hover:text-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;
