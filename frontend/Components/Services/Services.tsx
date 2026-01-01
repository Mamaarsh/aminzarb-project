import React from "react";
import Container from "../Container";
import Image from "next/image";
import services from "../../public/image/services.svg";
import Service from "./Service";
import StarBg from "../../public/vectors/starBg.png";

function Services() {
  return (
    <div className="relative pt-40 pb-64 w-full overflow-hidden">
      <div className="absolute right-[-470px] top-[-30px] w-[557px] h-[557px] rounded-full border-[3px] border-[#CAAFD6] z-10" />
      <div className="absolute left-[-480px] bottom-[50px] w-[557px] h-[557px] rounded-full border-[3px] border-[#CAAFD6] z-1" />
      <Container>
        <div className="relative px-4">
          <div className="flex flex-col items-start gap-4 ">
            <div className="flex items-center gap-3 px-3">
              <Image
                src={services}
                alt="services"
                className="w-[28px] h-[28px] md:w-[32px] md:h-[32px]"
              />
              <h2 className="text-[28px] md:text-[32px]  font-medium text-[#331240]">
                خدماتی که ما ارائه میدیم
              </h2>
            </div>
            <p className="text-[20px] md:text-[24px] px-3 font-light text-[#331240]/80">
              راه حل های پیشنهادی ما برای توسعه کسب و کار شما
            </p>
          </div>

          <div className="mt-12 flex items-center gap-6 w-full">
            <Service
              title="توسعه و طراحی وب سایت"
              subtitle="ساخت وب‌سایتی اختصاصی، مدرن و کاربرپسند برای تجربه جذاب مشتریان شما"
            />
            <Service
              title="فرهنگ و شخصیت برند"
              subtitle="با تعریف ارزش‌ها، باورها و لحن ارتباطی برند، شخصیتی عالی برای کسب‌وکار شما می‌سازیم"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 mt-6">
            <Service
              title="محتوا و تبلیغات"
              subtitle="تولید و اجرای محتوای تبلیغاتی برای شبکه‌های اجتماعی برند شما"
            />

            <Service
              title="هویت بصری"
              subtitle="طراحی هویت بصری یکتا و جذاب دهنده شخصیت برند شماست"
            />

            <Service
              title="استراتژی برند"
              subtitle="با تحلیل دقیق بازار و رقبا، استراتژی برند شما را می‌سازیم"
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
