import React from "react";
import Image, { StaticImageData } from "next/image";

type ImageProp =
  | string
  | StaticImageData
  | React.ReactElement
  | ((props: any) => React.ReactElement);

interface IAleman {
  title: string;
  dec: string;
  image: ImageProp;
}

function Aleman({ title, dec, image }: IAleman) {
  const renderImage = () => {
    // If a React element was passed (e.g. <Icon />), render it directly
    if (React.isValidElement(image)) {
      return (
        <div className="shadow-[0px_4px_4px_rgba(0,0,0,0.25)] w-[50px] h-[50px] p-3 rounded-full bg-[#ffffff] flex items-center justify-center">
          {image}
        </div>
      );
    }

    // If an SVG was imported as a React component (function), call it with className
    if (typeof image === "function") {
      const Icon = image as any;
      return (
        <div className="shadow-[0px_4px_4px_rgba(0,0,0,0.25)] w-[50px] h-[50px] p-3 rounded-full bg-[#ffffff] flex items-center justify-center">
          <Icon className="w-[24px] h-[24px]" />
        </div>
      );
    }

    // Otherwise assume it's a static src (string or StaticImageData) usable by next/image
    return (
      <div className="w-[50px] h-[50px] shadow-[0px_4px_4px_rgba(0,0,0,0.25)] p-3 rounded-full bg-[#ffffff] flex items-center justify-center">
        <Image
          src={image as string | StaticImageData}
          alt={title}
          width={24}
          height={24}
        />
      </div>
    );
  };

  return (
    <div className="flex items-center gap-2.5">
      <div className="flex flex-col gap-0.5 text-left">
        <span className="text-[#622E7B] font-medium text-[20px]">{title}</span>
        <p className="text-[16px] text-[#000000]">{dec}</p>
      </div>
      {renderImage()}
    </div>
  );
}

export default Aleman;
