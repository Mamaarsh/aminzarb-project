import React from "react";
import Container from "../Container";
import Image from "next/image";
import services from "../../../../public/image/services.svg";
import Service from "./Service";
import StarBg from "../../../../public/vectors/starBg.png";

function Services() {
  return (
    <div className="relative pt-40 pb-64 w-full overflow-hidden">
      <div className="absolute right-[-470px] top-[-30px] w-[557px] h-[557px] rounded-full border-[3px] border-[#CAAFD6] z-10" />
      <div className="absolute left-[-480px] bottom-[50px] w-[557px] h-[557px] rounded-full border-[3px] border-[#CAAFD6] z-1" />
      <Container>
        <div className="relative px-4">
          <div className="flex flex-col items-end gap-4 ">
            <div className="flex items-center gap-3 px-3">
              <h2 className="text-[28px] md:text-[32px]  font-medium text-[#331240]">
                Our Services
              </h2>
              <Image
                src={services}
                alt="services"
                className="w-[28px] h-[28px] md:w-[32px] md:h-[32px]"
              />
            </div>
            <p className="text-[20px] md:text-[24px] px-3 font-light text-[#331240]/80">
              Our recommended solutions for developing your business
            </p>
          </div>

          <div className="mt-12 flex items-center gap-6 w-full">
            <Service
              title="Web development & design"
              subtitle="Building a dedicated, modern and user-friendly website for an engaging customer experience"
            />
            <Service
              title="Brand culture & personality"
              subtitle="By defining your brand's values and tone of communication, we create a great personality for your business"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 mt-6">
            <Service
              title="Content & advertising"
              subtitle="Production and implementation of promotional content for your brand's social networks"
            />

            <Service
              title="Visual identity"
              subtitle="Visual identity design reflects your brand personality"
            />

            <Service
              title="Brand strategy"
              subtitle="With a detailed analysis of the market and competitors, we create your brand strategy"
            />
          </div>
        </div>
        <div className="absolute w-[20vw] h-[10vw] min-w-[100px] bottom-[150px] left-[-2vw] rounded-full opacity-70 blur-[100px] z-[-1] bg-[#f2ebf5]" />
      </Container>
      {/* the star in the bottom of component */}
      <div className=" absolute bottom-[50px] right-[-30px]">
        <Image className="w-[120px]" src={StarBg} alt="#" />
      </div>
    </div>
  );
}

export default Services;
