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
import servicemain from "../../public/image/servicemain.png";
import CategoryMarquee from "@/Components/Hero/CategoryMarquee";

export interface IService {
    work_steps?: WorkStep[];
    WorkStep?: WorkStep[];
    WorkInstance?: WorkInstance[];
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



const defaultWorkSteps: WorkStep[] = [];
const defaultWorkInstance: WorkInstance[] = [];

// Helper function to check image URLs
const isValidImageUrl = (url: string | undefined): boolean => {
    return !!(url && url.startsWith('http') && url.length > 10);
};

function PortfolioTemplate({
    work_steps = defaultWorkSteps,
    WorkStep = defaultWorkSteps,
    WorkInstance = defaultWorkInstance,
}: IService) {
    const safeWorkInstance = WorkInstance || defaultWorkInstance;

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
                                نمونه کار مجموعه برندینگ امین الضرب              </h1>
                            <h2 className="font-semibold text-[32px] text-[#CAAFD6]">
                                نگاهی به مسیر خلق برندهای ماندگار
                            </h2>
                        </div>
                        <div className="relative">
                            <Image
                                src={servicemain}
                                alt="Main Image"
                                width={200}
                                height={300}
                                unoptimized={true}
                                className="w-[431px]"
                            />

                            <div className="absolute w-[400px] h-[150px] bg-[#D9D9D9] rounded-full blur-[120px] opacity-70 top-0 z-0" />
                        </div>
                    </div>

                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 self-start ">
                        <span className="text-[16px] font-light">نمونه کار های ما</span>
                    </div>




                    {/* Features Section */}
                    <div className="bg-white">
                        <div className="w-full h-full flex flex-col items-center ">
                            {/* Header */}
                            <div className="flex flex-col items-center gap-2 mt-9 p-10">
                                <div className="flex items-center gap-4 ml-4">
                                    <div className="h-[25px] w-[5px] bg-black rounded-full mt-1.5" />
                                    <span className="font-semibold text-2xl">
                                        نمونه کار های ما
                                    </span>
                                </div>
                                <span className="text-2xl text-[#818181]">
                                    از پروژه های موفقی که انجام دادیم
                                </span>
                            </div>
                        </div>
                    </div>

                   <div className="relative w-full overflow-hidden bg-transparent py-4 mt-24">
                           <CategoryMarquee />
                         </div>
                    {/* Works Section */}

                    <div className="grid grid-cols-3 gap-6">
                        {safeWorkInstance.map((item, index) => (
                            <WorkCart
                                key={`work-instance-${index}-${item.title}`}
                                imageSrc={item.imageSrc}
                                title={item.title}
                            />
                        ))}
                    </div>
                </div>
            </Container>


        </>
    );
}

export default PortfolioTemplate;