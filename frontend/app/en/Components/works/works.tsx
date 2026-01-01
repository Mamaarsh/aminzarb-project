import React from "react";
import Container from "../Container";
import Image from "next/image";
import work from "../../../../public/image/work.svg";
import Button from "../Button";
import { GoArrowUpLeft, GoArrowUpRight } from "react-icons/go";
import instance from "../../../../public/image/Instance.png";
import StarBg from "../../../../public/vectors/starBg.png";

function Works() {
  return (
    <>
      <div className="relative pt-10 pb-72 w-full overflow-hidden">
        <div className="absolute right-[-470px] bottom-[200px] w-[557px] h-[557px] rounded-full border-[1px] border-[#CAAFD6] z-10" />
        <div className="absolute left-[-450px] bottom-[-50px] w-[557px] h-[557px] rounded-full border-[1px] border-[#CAAFD6] z-10" />

        <Container>
          <div className="flex flex-row-reverse items-center justify-between px-4 mb-10">
            <div className="flex flex-col items-end gap-4 ">
              <div className="flex items-center gap-3 px-3">
                <h2 className="text-[28px] md:text-[32px]  font-medium text-[#331240]">
                  Our Projects
                </h2>
                <Image
                  src={work}
                  alt="services"
                  className="w-[28px] h-[28px] md:w-[32px] md:h-[32px]"
                />
              </div>
              <p className="text-[20px] md:text-[24px] px-3 font-light text-[#331240]/80">
                ...Some of the successful projects we have completed
              </p>
            </div>
            <div>
              <Button
                variant="main-orange-hover"
                className="flex items-center gap-4"
              >
                <GoArrowUpRight size={25} className="stroke-1" />
                See All
              </Button>
            </div>
          </div>
          <div className="flex flex-col items-center gap-20">
            <div className="w-full bg-[#F1E9F4] rounded-[32px] flex items-center justify-center">
              <div className="flex items-center gap-10 py-2.5">
                <span className="text-[24px] font-bold text-[#AF87C2]">
                  Content production
                </span>
                <span className="text-[24px] font-bold text-[#AF87C2]">
                  SEO
                </span>
                <span className=" bg-[#ffffff] rounded-[32px] p-4 text-[36px] font-bold text-[#7B399A]">
                  Web development
                </span>
                <span className="text-[24px] font-bold text-[#AF87C2]">
                  UI/UX design
                </span>
                <span className="text-[24px] font-bold text-[#AF87C2]">
                  Graphic design
                </span>
              </div>
            </div>
            <div className="relative w-fit">
              <div className="absolute inset-0 rounded-[32px] bg-[#9560AE] w-[1264px] h-[700px] translate-y-[-38px] translate-x-8 -z-10" />
              <Image
                src={instance}
                alt="instance"
                className="w-[1200px] h-[700px] rounded-[32px]"
              />
            </div>
          </div>
        </Container>
        <div className="absolute w-[20vw] h-[10vw] min-w-[100px] bottom-[400px] right-[-5vw] rounded-full opacity-70 blur-[100px] z-[-1] bg-[#f2ebf5]" />
        {/* the star in the bottom of component */}
        <div className=" absolute bottom-[165px] left-[48px]">
          <Image className="w-[120px]" src={StarBg} alt="#" />
        </div>
      </div>
    </>
  );
}

export default Works;
