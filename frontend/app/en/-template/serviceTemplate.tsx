import Container from "@/Components/Container";
import Image, { StaticImageData } from "next/image";
import React from "react";
import { GoArrowLeft, GoArrowUpLeft } from "react-icons/go";
import { MdOutlineVerified, MdRocketLaunch } from "react-icons/md";
import bgDec from "../../public/image/bgDec.png";
import vector from "../../public/image/vectorservices.png";
import starbgw from "../../public/vectors/starBgW.png";
import ScrollDivAnime from "@/Components/ScrollAnimeDiv";
import Carts from "./Carts";
import Star from "../../public/image/Star.png";
import Comments from "@/Components/Comment/Comments";
import WorkCart from "./WorkCart";
import Button from "@/Components/Button";

export interface IService {
  id: number;
  unique_id: string;
  name: string;
  image_main: string;
  image_main_url: string;
  image_head: string;
  image_head_url: string;
  image_dec: string;
  image_dec_url: string;
  image1: string;
  image1_url: string;
  image2: string;
  image2_url: string;
  image3: string;
  image3_url: string;
  image4: string;
  image4_url: string;
  short_description: string;
  full_description: string;
  language: string;
  department: number;
  department_name: string;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  features: FeatureItem[];
  work_steps: WorkStep[];
  mini_caption: MiniCaption;
  description_detail: DescriptionDetail;
  WorkStep: WorkStep[];
  WorkInstance: WorkInstance[];
}

export interface WorkInstance {
  imageSrc: string | StaticImageData;
  title: string;
}

export interface WorkStep {
  title: string;
  caption: string;
  logo: string;
  logo_url: string;
}

export interface FeatureItem {
  title: string;
}

export interface MiniCaption {
  title: string;
  caption: string;
  image: string;
  image_url: string;
}

export interface DescriptionDetail {
  title: string;
  dec: string;
}

// Default values for missing data
const defaultMiniCaption = {
  title: "خدمات تخصصی",
  caption: "توضیحات مربوط به خدمات تخصصی مجموعه برندینگ امین الضرب",
  image: "",
  image_url: ""
};

const defaultDescriptionDetail = {
  title: "توضیحات خدمات",
  dec: "<p>توضیحات کامل خدمات در این بخش قرار می‌گیرد.</p>"
};

const defaultWorkSteps: WorkStep[] = [];
const defaultFeatures: FeatureItem[] = [];
const defaultWorkInstance: WorkInstance[] = [];

// Helper function to check image URLs
const isValidImageUrl = (url: string | undefined): boolean => {
  return !!(url && url.startsWith('http') && url.length > 10);
};

function ServiceTemplate({
  id,
  unique_id,
  name = "خدمات",
  image_main_url,
  image_head_url,
  image_dec_url,
  image1_url,
  image2_url,
  image3_url,
  image4_url,
  short_description = "توضیحات کوتاه خدمات",
  full_description = "",
  work_steps = defaultWorkSteps,
  features = defaultFeatures,
  mini_caption = defaultMiniCaption,
  description_detail = defaultDescriptionDetail,
  WorkStep = defaultWorkSteps,
  WorkInstance = defaultWorkInstance,
}: IService) {

  // Safe data access with fallbacks
  const safeMiniCaption = mini_caption || defaultMiniCaption;
  const safeDescriptionDetail = description_detail || defaultDescriptionDetail;
  const safeWorkSteps = work_steps || WorkStep || defaultWorkSteps;
  const safeFeatures = features || defaultFeatures;
  const safeWorkInstance = WorkInstance || defaultWorkInstance;
  const safeName = name || "خدمات";
  const safeShortDescription = short_description || "توضیحات کوتاه خدمات";

  // Check if image URLs are valid
  const hasImageMain = isValidImageUrl(image_main_url);
  const hasImageHead = isValidImageUrl(image_head_url);
  const hasImageDec = isValidImageUrl(image_dec_url);
  const hasImage1 = isValidImageUrl(image1_url);
  const hasImage2 = isValidImageUrl(image2_url);
  const hasImage3 = isValidImageUrl(image3_url);
  const hasImage4 = isValidImageUrl(image4_url);

  // Safe HTML content
  const createMarkup = (html: string) => {
    return { __html: html };
  };

  return (
    <>
      {/* Background Layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#ffffff] to-[#f0eaf4] opacity-60 -z-10 min-h-screen" />
      <Container>
        {/* Header Section */}
        <div className="relative z-10 pb-14 mt-24">
          <div className="bg-[#622E7B] rounded-3xl w-full flex items-center justify-between">
            <div className="flex flex-col items-start gap-5 px-11 py-14">
              <h1 className="font-semibold text-[44px] text-white">
                خدمات مجموعه برندینگ امین الضرب
              </h1>
              <h2 className="font-semibold text-[32px] text-[#CAAFD6]">
                {safeName}
              </h2>
            </div>
            <div className="relative">
              {hasImageMain ? (
                <Image
                  src={image_main_url}
                  alt="Main Image"
                  width={200}
                  height={300}
                  unoptimized={true}
                  className="w-[431px]"
                />
              ) : (
                <div className="w-96 h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500">تصویر اصلی</span>
                </div>
              )}
              <div className="absolute w-[400px] h-[150px] bg-[#D9D9D9] rounded-full blur-[120px] opacity-70 top-0 z-0" />
            </div>
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 self-start px-2.5 pt-4">
            <span className="text-[16px] font-light">خدمات</span>
            <GoArrowLeft size={16} className="text-[#622E7B]" />
            <span className="text-[16px] font-light">{safeName}</span>
          </div>

          {/* Main Content */}
          <div className="my-14 flex items-center justify-between">
            <div className="flex flex-col w-1/3 gap-28">
              <div className="flex flex-col gap-10">
                <h2 className="text-[32px] font-bold text-[#622E7B]">
                  {safeName}
                </h2>
                <p className="text-[20px]">{safeShortDescription}</p>
              </div>
              <button className="px-8 py-3.5 rounded-2xl flex items-center gap-4 bg-[#7B399A] w-[188px]">
                <span className="text-[20px] text-white">شروع پروژه</span>
                <MdRocketLaunch size={24} className="text-[#E4D6EA]" />
              </button>
            </div>

            <div className="w-2/3 h-[400px] relative">
              <button className="bg-[#D5A646] rounded-4xl px-5 py-4 flex items-center gap-2.5 absolute top-[10%] right-[40%] z-20">
                <MdOutlineVerified size={24} className="text-[#FFF1D4]" />
                <span className="text-[16px] font-medium text-white">
                  با بیش از ۳ سال تجربه در طراحی
                </span>
              </button>
              {hasImageHead ? (
                <Image
                  className="absolute top-[50%] left-[50%] translate-x-[-80%] translate-y-[-50%]"
                  src={image_head_url}
                  alt="Head Image"
                  width={550}
                  height={550}
                  unoptimized={true}
                />
              ) : (
                <div className="absolute top-[50%] left-[50%] translate-x-[-80%] translate-y-[-50%] w-96 h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500">تصویر سربرگ</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>

      {/* Description Section */}
      <div className="bg-[#fefefe]">
        <Container>
          <div className="relative w-full py-20 flex items-center justify-around">
            <div className="relative w-[400px]">
              <div className="w-[320px] h-[320px] bg-gradient-to-b from-[#9560AE] to-[#3E2848] rounded-[48px]" />
              {hasImageDec ? (
                <Image
                  className="absolute inset-0 right-[20px] top-[20px] w-[320px] h-[320px] rounded-[48px] z-10 object-cover"
                  src={image_dec_url}
                  alt={safeName}
                  width={320}
                  height={320}
                  unoptimized={true}
                />
              ) : (
                <div className="absolute inset-0 right-[-10px] top-[-10px] w-[380px] h-[380px] rounded-[48px] z-10 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">تصویر توضیحات</span>
                </div>
              )}
            </div>
            <div className="bg-gradient-to-b from-[#9560AE] to-[#3E2848] h-[379px] rounded-[48px] relative">
              <span className="text-[24px] text-[#4A225C] bg-white rounded-[13px] px-3 py-1 font-semibold absolute top-[40px] right-[76px] z-10">
                {safeMiniCaption.title}
              </span>
              <Image
                className="w-[65px] absolute top-[25px] right-[435px] opacity-44"
                src={starbgw}
                alt=""
              />
              <div className="mt-16 mr-9 h-[347px] w-[819px] rounded-[48px] p-9">
                <p className="text-white text-lg font-medium leading-[192%] w-[90%]">
                  {safeMiniCaption.caption}
                </p>
              </div>
              <Image
                className="absolute top-[-90px] left-[-90px]"
                src={vector}
                alt=""
                width={280}
                height={280}
              />
            </div>
          </div>

          <h2 className="text-[#000000]/6 text-[40px] text-center font-semibold">
            مجموعه برندینگ امین الضرب
          </h2>

          {/* Grid Section */}
          <div className="border border-[#000000]/50 rounded-3xl my-7">
            <div className="grid grid-cols-9 grid-rows-9 gap-6 py-5 px-8 h-[750px]">
              <div className="col-span-3 row-span-5 col-start-7 row-start-1">
                {hasImage1 ? (
                  <Image
                    src={image1_url}
                    alt="image1"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover rounded-2xl"
                    unoptimized={true}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 rounded-2xl flex items-center justify-center">
                    <span className="text-gray-500">تصویر ۱</span>
                  </div>
                )}
              </div>
              <div className="col-span-6 row-span-1 col-start-1 row-start-1">
                <button className="bg-[#866794] font-semibold text-2xl text-white rounded-2xl py-3 w-full h-full">
                  {safeDescriptionDetail.title}
                </button>
              </div>
              <div className="col-span-6 row-span-4 col-start-1 row-start-2 bg-[#F0F0F0] rounded-2xl py-6 px-8 my-2.5">
                <div
                  className="font-medium text-[20px] text-[#25112E]/80 text-start"
                  dangerouslySetInnerHTML={createMarkup(safeDescriptionDetail.dec)}
                />
              </div>
              <div className="col-span-2 row-span-4 col-start-1 row-start-6">
                {hasImage2 ? (
                  <Image
                    src={image2_url}
                    alt="image2"
                    width={200}
                    height={200}
                    className="w-full h-full object-cover rounded-2xl"
                    unoptimized={true}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 rounded-2xl flex items-center justify-center">
                    <span className="text-gray-500">تصویر ۲</span>
                  </div>
                )}
              </div>
              <div className="col-span-5 row-span-4 col-start-3 row-start-6">
                {hasImage3 ? (
                  <Image
                    src={image3_url}
                    alt="image3"
                    width={300}
                    height={200}
                    className="w-full h-full object-cover rounded-2xl"
                    unoptimized={true}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 rounded-2xl flex items-center justify-center">
                    <span className="text-gray-500">تصویر ۳</span>
                  </div>
                )}
              </div>
              <div className="col-span-2 row-span-4 col-start-8 row-start-6">
                {hasImage4 ? (
                  <Image
                    src={image4_url}
                    alt="image4"
                    width={200}
                    height={200}
                    className="w-full h-full object-cover rounded-2xl"
                    unoptimized={true}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 rounded-2xl flex items-center justify-center">
                    <span className="text-gray-500">تصویر ۴</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Work Process Cards */}
      <div className="py-20">
        <div className="px-20 flex flex-col items-center gap-2.5">
          <ScrollDivAnime
            text="فــــــرآیند کــــــار"
            widthLeft={1}
            widthRight={1}
            hideAnimeRight="bg-gradient-to-r from-[#3E2848] to-[#ffffff]"
            hideAnimeLeft="bg-gradient-to-l from-[#3E2848] to-[#ffffff]"
            className="text-2xl font-semibold text-[#3E2848] mx-5"
          />
          <span className="text-[#622E7B]/20 text-2xl">
            روند مراحل خدمات {safeName} که برای شما انجام میدهیم
          </span>
        </div>

        <div className="bg-gradient-to-br from-[#c5bec8] to-[#f1ebf3] w-full flex items-center gap-10 justify-center rounded-2xl pb-12 pt-8 relative z-[1] mt-7">
          {safeWorkSteps.length > 0 ? (
            safeWorkSteps.map((step, index) => (
              <React.Fragment key={`workstep-${index}-${step.title}`}>
                <Carts
                  image={step.logo_url}
                  title={step.title}
                  description={step.caption}
                />
                {index < safeWorkSteps.length - 1 && (
                  <GoArrowLeft size={24} className="text-white stroke-1" />
                )}
              </React.Fragment>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 text-lg">مراحل کاری تعریف نشده است</p>
            </div>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white">
        <div className="w-full h-full flex flex-col items-center pt-40">
          {/* Header */}
          <div className="flex flex-col items-center gap-2 mt-9">
            <div className="flex items-center gap-4 ml-4">
              <div className="h-[25px] w-[5px] bg-black rounded-full mt-1.5" />
              <span className="font-semibold text-2xl">
                ویژگی‌های کلیدی پروژه‌های ما
              </span>
            </div>
            <span className="text-2xl text-[#7B399A]">
              آنچه خدمات ما را متمایز می‌کند
            </span>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-4 grid-rows-2 gap-4 py-11">
            {safeFeatures.map((item, index) => (
              <div
                key={`feature-${index}-${item.title}`}
                className="rounded-2xl bg-[#9560AE]/20 flex items-center gap-3 py-3 px-10"
              >
                <Image src={Star} alt="Star" className="w-[32px] h-[32px]" />
                <span className="text-[#31173E] font-medium text-[20px]">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Works Section */}
        <div className="w-full h-full flex flex-col items-center pt-36">
          <div className="flex items-center gap-4 ml-4 mb-16">
            <div className="h-[25px] w-[5px] bg-black rounded-full mt-1.5" />
            <span className="font-semibold text-2xl">
              نمونه کار های طراحی UI UX ما
            </span>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {safeWorkInstance.map((item, index) => (
              <WorkCart 
                key={`work-instance-${index}-${item.title}`}
                imageSrc={item.imageSrc} 
                title={item.title} 
              />
            ))}
          </div>

          <div className="flex gap-8 items-center mt-16">
            <div className="flex flex-col items-center gap-2">
              <span className="font-medium text-xl text-[#4A225C]">
                150 + نمونه بیشتر
              </span>
              <div className="h-[2px] w-[110px] bg-[#622E7B] rounded-full" />
            </div>
            <Button variant="purple">
              <span className="font-medium text-xl">
                مشاهده همه نمونه کار ها
              </span>
              <GoArrowUpLeft size={24} className="stroke-1" />
            </Button>
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-52">
          <Comments />
        </div>
      </div>
    </>
  );
}

export default ServiceTemplate;