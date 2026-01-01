import Container from "@/Components/Container";
import Image, { StaticImageData } from "next/image";
import React from "react";
import { GoArrowLeft } from "react-icons/go";
import imagehead from "../../public/image/services.svg";


function page() {
  return (
    <>
      {/* Background Layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#ffffff] to-[#f0eaf4] opacity-60 -z-10 min-h-screen" />
      <Container>
        {/* Content Layer */}
        <div className="relative z-10 pb-14 mt-24">
          {/* the main div on the header */}
          <div className="bg-[#622E7B] rounded-3xl w-full flex items-center justify-between">
            <div className="flex flex-col items-start gap-5 px-11 py-14">
              <span className="font-semibold text-5xl text-[#ffffff] ">
                وبلاگ مجموعه برندینگ امین الضرب
              </span>
              <span className="font-semibold text-[32px] text-[#CAAFD6]">
                اینجا یاد بگیر              </span>
            </div>

            <div className="relative">
              <Image src={imagehead} alt="Image" />
              <div className="absolute w-[400px] h-[150px] bg-[#D9D9D9] rounded-full blur-[120px] opacity-70 top-0 z-0" />
            </div>
          </div>
          {/* <div>
            <Image
              src={ImageMain}
              alt=""
              className="w-full h-[350px] rounded-3xl mt-16 mb-4"
            />
          </div> */}

          <div className="flex items-center gap-2 self-start px-2.5 pt-4">
            <span className="text-[16px] font-light">بلاگ های ما</span>
          </div>
          <div>
            
          </div>
        </div>
      </Container>
    </>
  )
}

export default page