import React from "react";
import Container from "../Container";
import Image from "next/image";
import Star from "../../../../public/vectors/Star.svg";
import Aleman from "./Aleman";
import think from "../../../../public/vectors/think.svg";
import primary from "../../../../public/vectors/primary.svg";
import ListImage from "../../../../public/vectors/XMLID_350_.svg";
import Amar from "./Amar";
import ImageSection from "./ImageSection";

function About() {
  return (
    <div className="relative pt-10 pb-40 w-full overflow-hidden">
      <div className="absolute right-[-370px] bottom-[100px] w-[557px] h-[557px] rounded-full border-[1px] border-[#CAAFD6] z-10" />
      <Container>
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col items-end gap-4 w-[800px]">
            <div className="flex items-center gap-1.5">
              <span className="font-medium text-[20px]">About Company</span>
              <Image src={Star} alt="Star" className="w-[32px] h-[32px]" />
            </div>
            <div className="text-left">
              <span className="text-[32px] font-semibold">
                Branding Collection on the Path of Growth and Creativity,
                Strategy and Innovative Design
              </span>
              <p className="text-[20px] mt-4">
                At Amin Al Zarb, we believe that every brand has a unique story.
                With careful analysis, creative design, and a distinctive
                experience, we connect your brand to the future so that you are
                always ahead of the competition. Our goal is to build a lasting
                identity that shines in the minds of the audience.
              </p>
            </div>
            <div className="flex flex-col items-end justify-center gap-8 my-16">
              <Aleman
                title="Lasting creativity"
                dec="New ideas that differentiate your brand from your competitors."
                image={think}
              />
              <Aleman
                title="Targeted strategy"
                dec="New ideas that differentiate your brand from your competitors."
                image={primary}
              />
              <Aleman
                title="Multidisciplinary experience"
                dec="Combining design, analysis for all-round brand growth."
                image={ListImage}
              />
            </div>
          </div>
          <ImageSection />
        </div>
        <div className="flex items-center justify-around mt-14">
          <Amar ragham={50} title="positive feedback" />
          <Amar ragham={50} title="successful projects" />
          <Amar ragham={15} title="active users" />
          <Amar ragham={5} title="years of experience" />
        </div>
      </Container>
      <div className="absolute w-[35vw] h-[35vw] min-w-[100px] bottom-[100px] right-[-1vw] rounded-full opacity-70 blur-[100px] z-[-1] bg-[#f2ebf5]" />
    </div>
  );
}

export default About;
