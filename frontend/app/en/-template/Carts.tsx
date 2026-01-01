import Image, { StaticImageData } from "next/image";
import React from "react";

interface ICards {
  image: string | StaticImageData;
  title: string;
  description: string;
}

function Carts({ image, title, description }: ICards) {
  const isStringImage = typeof image === 'string';
  
  return (
    <div className="relative">
      <div className="bg-[#FFFFFF] max-w-[210px] max-h-[220px] flex flex-col items-center justify-center gap-1.5 rounded-3xl relative z-[2]">
        <div className="bg-[#F8F8F8] h-[67px] w-[67px] rounded-full relative pt-4 mt-4 flex items-center justify-center">
          {isStringImage ? (
            <Image 
              src={image} 
              alt="icon" 
              width={43}
              height={43}
              className="w-[43px] h-[43px]"
              unoptimized={true}
            />
          ) : (
            <Image 
              src={image} 
              alt="icon" 
              className="w-[43px] h-[43px]"
            />
          )}
        </div>
        <div className="flex flex-col items-center gap-3 px-8 pb-9 pt-6 ">
          <span className="text-xl font-medium">{title}</span>
          <p className="text-[#4B4B4B] text-center text-[15px] font-light leading-6">{description}</p>
        </div>
      </div>
      <div className="w-[235px] h-[210px] bg-[#E7E0E9] absolute top-[26px] left-[-12px] z-[1] rounded-3xl" />
    </div>
  );
}

export default Carts;