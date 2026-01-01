import Image, { StaticImageData } from "next/image";
import React from "react";

interface IComment {
  title: string;
  subtitle: string;
  dec: string;
  Images: string | StaticImageData;
}

function Comment({ title, subtitle, dec, Images }: IComment) {
  return (
      <div className="group w-[350px] h-[510px] flex flex-col items-center justify-center  bg-[#F1E9F4] hover:bg-[#7B399A] hover:text-[#FFFFFF] rounded-[24px] gap-5">
        <div
          className="profile border-2 border-[#AF87C2] group-hover:border-[#4A225C] rounded-full w-[165px] h-[165px]
      "
        >

          <Image src={Images} alt={title} className="p-5 w-full h-full" />
        </div>
        <div className="stars text-[#7B399A] group-hover:text-white"></div>
        <div className="flex flex-col items-center text-center">
          <span className="font-semibold text-[24px]">{title}</span>
          <span className="font-light text-[20px] text-[#7B399A] group-hover:text-white ">
            {subtitle}
          </span>
          <span className="text-[#7B399A] font-bold text-[64px] group-hover:text-white">،،</span>
          <p className="text-[16px] px-5 pb-6">{dec}</p>
        </div>
      </div>
  );
}

export default Comment;
