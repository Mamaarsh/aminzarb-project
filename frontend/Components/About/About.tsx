import React from "react";
import Container from "../Container";
import Image from "next/image";
import Star from "../../public/vectors/Star.svg";
import Aleman from "./Aleman";
import think from "../../public/vectors/think.svg";
import primary from "../../public/vectors/primary.svg";
import ListImage from "../../public/vectors/XMLID_350_.svg";
import Amar from "./Amar";
import ImageSection from "./ImageSection";

function About() {
  return (
    <div className="relative pt-10 pb-40 w-full overflow-hidden">
      
      <div className="absolute right-[-370px] bottom-[100px] w-[557px] h-[557px] rounded-full border-[1px] border-[#CAAFD6] z-10" />
      <Container>
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col items-start gap-4 w-[800px]">
            <div className="flex items-center gap-1.5">
              <Image src={Star} alt="Star" className="w-[32px] h-[32px]" />
              <span className="font-medium text-[20px]">درباره مجموعه</span>
            </div>
            <div>
              <span className="text-[32px] font-semibold">
                امین الضرب؛ همسفر برندها در مسیر رشد <br />
                با خلاقیت،استراتژی و طراحی نوآورانه
              </span>
              <p className="text-[20px] mt-4">
                ما در امین الضرب باور داریم که هر برند داستانی منحصر‌به‌فرد
                دارد. با تحلیل دقیق، طراحی خلاقانه و تجربه‌ای متمایز، برند شما
                را به آینده متصل می‌کنیم تا همیشه جلوتر از رقبا باشید.هدف ما
                ساختن هویتی ماندگار است که در ذهن مخاطب بدرخشد.
              </p>
            </div>
            <div className="flex flex-col gap-8 my-16">
              <Aleman
                title="خلاقیت ماندگار"
                dec="ایده‌های نو که برند شما را از رقبا متمایز می‌کند."
                image={think}
              />
              <Aleman
                title="استراتژی هدفمند"
                dec="برنامه‌ریزی دقیق برای رسیدن به نتایج واقعی و اثرگذار."
                image={primary}
              />
              <Aleman
                title="تجربه چندتخصصی"
                dec="ترکیب طراحی، تحلیل و تولید محتوا برای رشد همه‌جانبه برند."
                image={ListImage}
              />
            </div>
          </div>
          <ImageSection />
        </div>
        <div className="flex items-center justify-around mt-14">
          <Amar ragham={50} title="بازخورد مثبت" />
          <Amar ragham={50} title="پروژه های موفق" />
          <Amar ragham={15} title="کاربر فعال" />
          <Amar ragham={5} title="سال تجربه" />
        </div>
      </Container>
      <div className="absolute w-[35vw] h-[35vw] min-w-[100px] bottom-[100px] right-[-1vw] rounded-full opacity-70 blur-[100px] z-[-1] bg-[#f2ebf5]" />
    </div>
  );
}

export default About;
