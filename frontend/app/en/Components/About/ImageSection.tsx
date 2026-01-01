import Image from "next/image";
import React from "react";
import Image1 from "../../../../public/image/imageAbout1.png";
import Image2 from "../../../../public/image/imageAbout2.png";

function ImageSection() {
  return (
    // 80px for Container (use for relative) and 96px for spacing
    <div className="relative pl-[176px]"> 
      <Image src={Image1} alt="Big team" className="w-[470px] h-[623px]" />
      <div className="absolute top-[288px] left-[80px] w-[218px] h-[270px] rounded-2xl shadow-lg">
        <Image src={Image2} alt="Small team" className="" />
      </div>
    </div>
  );
}

export default ImageSection;
