import Image from "next/image";
import React from "react";
import aboutHead from "../../public/image/aboutHead.png";
import aboutimage from "../../public/image/aboutImage.png";
import aboutimage2 from "../../public/image/aboutimage2.png";
import aozabout from "../../public/image/AOZabout.png";
import Container from "@/Components/Container";
import {
  MdAutoAwesome,
  MdInsights,
  MdOutlineStars,
  MdOutlineVerified,
  MdOutlineViewInAr,
  MdOutlineVisibility,
  MdOutlineWebhook,
} from "react-icons/md";
import Value from "./components/value";
import { IoDiamondOutline } from "react-icons/io5";
import ScrollDivAnime from "@/Components/ScrollAnimeDiv";
import SwiperServices from "./components/SwiperServices";

function page() {
  return (
    <div className="mt-24">
      <Container>
        <div className="bg-[#622E7B] rounded-3xl w-full flex items-center justify-between">
          <div className="flex flex-col items-start gap-5 px-11 py-14">
            <h1 className="font-semibold text-[48px] text-white">
              درباره مجموعه برندینگ امین الضرب{" "}
            </h1>
            <h2 className="font-semibold text-[29px] text-[#CAAFD6]">
              همراه شما در مسیر ساخت و تقویت برندی قدرتمند
            </h2>
          </div>
          <div className="relative">
            <Image
              src={aboutHead}
              alt="Main Image"
              width={200}
              height={300}
              unoptimized={true}
              className="w-[431px]"
            />

            <div className="absolute w-[200px] h-[150px] bg-[#D9D9D9] rounded-full blur-[120px] opacity-70 left-32 top-0 z-0" />
          </div>
        </div>

        <div className="mt-24 mb-40 flex items-center justify-around w-full relative">
          <div className="w-1/2">
            <div className=" absolute top-[-50px] right-0">
              <Image src={aozabout} alt="AOZ" className=" opacity-10" />
            </div>
            <div className="flex items-center gap-3.5 mb-8">
              <div className="w-1 h-6 bg-[#7B399A] rounded-full" />
              <h1 className="text-[32px] font-semibold ">
                مجموعه برندینگ امین الضرب
              </h1>
            </div>
            <p className="text-[20px] text-[#555555]  ">
              آژانس دیجیتال برندینگ امین‌الضرب با هدف ساختن برندهایی اثرگذار و
              آینده‌محور شکل گرفته است. ما باور داریم هر برند داستانی
              منحصربه‌فرد دارد که اگر درست روایت شود، می‌تواند به یک سرمایه
              ماندگار تبدیل شود. مأموریت ما طراحی و تقویت هویت‌هایی است که
              نه‌تنها دیده شوند، بلکه در ذهن بمانند و اعتماد بسازند. در
              امین‌الضرب، ترکیبی از استراتژی دقیق، خلاقیت هدفمند و تحلیل
              داده‌محور را به‌کار می‌گیریم تا برندها را به جایگاهی برسانیم که
              شایسته آن هستند.تمرکز ما بر ایجاد تجربه‌هایی است که مخاطبان را
              درگیر، و برند را متمایز کند. هدف نهایی ما تبدیل هر همکاری به یک
              داستان موفقیت واقعی است.
            </p>
          </div>
          <div className="relative max-w-[450px]">
            <Image
              src={aboutimage}
              alt=""
              className=" w-full  z-10 rounded-2xl bg-cover"
            />
            <div className="bg-[#7B399A]/73 w-[90%] h-[90%] rounded-2xl absolute top-8 left-10 -z-10" />
          </div>
        </div>

        <div className="border-2 border-[#B78657]/25 rounded-2xl pb-16 pt-6 px-8 mx-10 mb-40">
          <div className="flex items-center gap-2 my-2">
            <MdOutlineStars size={32} className="text-[#B78657]" />
            <h1 className="text-[32px] font-semibold">داستان مجموعه ما</h1>
          </div>
          <div className="bg-[#B78657] w-[121px] h-[4px]" />
          <p className="text-[#555555] text-[20px] mt-8 w-[90%]">
            برند امین‌الضرب از جایی آغاز شد که نیاز کسب‌وکارها به هویتی حرفه‌ای
            و متمایز بیش از همیشه احساس می‌شد. ما با ترکیب تجربه، تحلیل و نگاه
            خلاقانه تصمیم گرفتیم فضای برندینگ را یک‌قدم جلوتر ببریم. مسیر ما از
            پروژه‌های کوچک شروع شد اما با نتایج قابل لمس و اعتماد مشتریان، به
            همکاری‌های بزرگ‌تر و تأثیرگذار رسید. امروز امین‌الضرب روایت رشد،
            تخصص و باور به ساختن برندهایی است که دیده می‌شوند و می‌مانند.{" "}
          </p>
        </div>

        <div className="flex w-full mb-36">
          <div className="w-full mr-10">
            <span className="text-[32px] font-semibold">
              ارزش‌هایی که ما بر پایه آنها برند می‌سازیم
            </span>
            <div className="flex flex-col items-start justify-center gap-6 my-14">
              <Value
                vector={<MdInsights size={32} className="text-[#7B399A]" />}
                text="خلاقیت هدفمند"
                subtext="هر ایده‌ای باید مسئله‌ای را حل کند و به رشد برند منجر شود"
              />
              <Value
                vector={
                  <MdOutlineVerified size={32} className="text-[#7B399A]" />
                }
                text="صداقت و شفافیت"
                subtext="در تمام مراحل، فرآیند و نتایج را به‌روشنی با مشتری به اشتراک ‌میگذاریم"
              />{" "}
              <Value
                vector={
                  <MdOutlineViewInAr size={32} className="text-[#7B399A]" />
                }
                text="استراتژی محوری"
                subtext="تمام تصمیم‌ها بر اساس تحقیق، تحلیل و مسیر درست برند گرفته می‌شود"
              />{" "}
              <Value
                vector={
                  <MdOutlineVisibility size={32} className="text-[#7B399A]" />
                }
                text="توجه به جزئیات"
                subtext="جزئیات کوچک، تفاوت‌های بزرگ می‌سازند و ما هیچ‌کدام را نادیده نمیگذاریم"
              />
              <Value
                vector={
                  <MdOutlineWebhook size={32} className="text-[#7B399A]" />
                }
                text="نوآوری مداوم"
                subtext="همیشه به‌دنبال راه‌حل‌های تازه و خلاقانه برای ساختن تجربه‌ای متفاوت هستیم"
              />
              <Value
                vector={<MdAutoAwesome size={32} className="text-[#7B399A]" />}
                text="مسئولیت‌پذیری در خروجی"
                subtext="برای نتیجه نهایی عالی تا رسیدن به بهترین کیفیت در کنار شما هستیم"
              />{" "}
            </div>
          </div>
          <div className="w-2/3 flex items-center justify-end p-6">
            <div className="relative">
              {/* Decorative Cross */}
              <div className="absolute -top-5 left-[-50px] text-purple-400">
                <div className="w-[250px] h-0.5 bg-[#9560AE] mb-4"></div>
                <div className="h-[250px] w-0.5 bg-[#9560AE] absolute top-[-30px] left-[25] "></div>
              </div>

              {/* Image Box */}
              <div className="rounded-2xl overflow-hidden shadow-sm mb-4">
                <Image
                  src={aboutimage2}
                  alt="team working together"
                  className="max-w-[380px] h-auto object-cover "
                />
              </div>

              {/* Caption */}
              <p className=" text-left text-[#515151] text-sm md:text-base">
                امین الضر‍ب همراه شما در هر لحظه و هر کجا...
              </p>
            </div>
          </div>
        </div>

        <div className="mb-44 mr-10">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <IoDiamondOutline size={32} className="text-[#B78657]" />
              <span className="font-semibold text-3xl">
                نقاط قوت برتر امین الضرب
              </span>
            </div>
            <div className="bg-[#B78657] w-[121px] h-[4px]" />
          </div>
          <div className="mt-16 flex flex-col items-start justify-center gap-7">
            <div className="flex items-center gap-4 ">
              <div className="border-2 border-[#555555] rounded-full w-[44] h-[44] flex items-center justify-center">
                <span className="text-[#555555] text-3xl font-light">1</span>
              </div>
              <div className="bg-[#B78657]/23 py-2.5 px-8 rounded-4xl">
                <span className="text-2xl text-[#555555]">
                  طراحی استراتژی دقیق برند برای کسب‌وکارهایی که مسیر توسعه و
                  سرمایه‌گذاری طی کردند
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="border-2 border-[#555555] rounded-full w-[44] h-[44] flex items-center justify-center">
                <span className="text-[#555555] text-3xl font-light">2</span>
              </div>
              <div className="bg-[#B78657]/23 py-2.5 px-8 rounded-4xl">
                <span className="text-2xl text-[#555555]">
                  طراحی تخصصی و اجرای موفق هویت بصری برای بیش از ۵۰ برند نوپا و
                  در حال رشد
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="border-2 border-[#555555] rounded-full w-[44] h-[44] flex items-center justify-center">
                <span className="text-[#555555] text-3xl font-light">3</span>
              </div>
              <div className="bg-[#B78657]/23 py-2.5 px-8 rounded-4xl">
                <span className="text-2xl text-[#555555]">
                  تبدیل نام‌های ناشناخته به برندهای قابل‌اعتماد و متمایز در
                  بازار هدف
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-40 mr-10">
            <ScrollDivAnime
              text="پروژه های موفق ما"
              widthLeft={1}
              widthRight={0}
              className="font-medium text-3xl"
            />
          <SwiperServices />
        </div>

        <div className="border-2 border-[#000000]/25 rounded-2xl py-16 px-12 flex flex-col items-start justify-center gap-7 mx-16">
            <span className="font-semibold text-3xl text-[#622E7B]">
              چرا امین الضرب ؟
            </span>
          <p className="text-[20px] text-[#313131]">
            در امین‌الضرب، فقط طراحی نمی‌کنیم؛ ما هویت می‌سازیم. به جای
            راه‌حل‌های عمومی و تکراری، برای هر برند مسیری اختصاصی طراحی می‌کنیم
            که بر اساس تحقیق، استراتژی دقیق و شناخت عمیق از بازار و مخاطب شکل
            می‌گیرد. ما باور داریم که یک برند زمانی موفق است که دیده شود، حس شود
            و در ذهن بماند. به همین دلیل، با ترکیب خلاقیت هدفمند، تحلیل داده، و
            تجربه عملی، به کسب‌وکارها کمک می‌کنیم نه فقط متفاوت باشند، بلکه
            معنادار و ماندگار شوند. آنچه ما را متمایز می‌کند، نگاه استراتژیک،
            تعهد به نتیجه نهایی و همراهی تا رسیدن به مقصد برندینگ است — نه صرفاً
            تحویل یک پروژه.
          </p>
        </div>
      </Container>
    </div>
  );
}

export default page;
