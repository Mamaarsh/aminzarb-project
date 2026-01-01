import React, { ComponentProps } from "react";

type Tvariant =
  | "gray"
  | "main"
  | "main-orange"
  | "main-orange-hover"
  | "none-bg"
  | "purple";

type Tchildren = ComponentProps<"button"> & {
  variant?: Tvariant;
};

export default function Button({
  children,
  className,
  variant,
  ...root
}: Tchildren) {
  const styleButtun =
    "text-[20px] transition-all hover:scale-105 duration-300 ease-in-out cursor-pointer";
  return (
    <button
      {...root}
      className={`${styleButtun} ${className || ""} ${Changevariant(variant)}`}
    >
      {children}
    </button>
  );
}

function Changevariant(variant?: Tvariant) {
  switch (variant) {
    case "main":
      return "bg-[#AF87C2] rounded-[32px] text-[#ffffff] font-semibold h-[55px] px-[20px]";
    case "gray":
      return "bg-[#8053A4]/15 text-[#000000] rounded-[32px] h-[55px] px-[20px]";
    case "main-orange-hover":
      return "hover:bg-[#D5A646] hover:text-[#ffffff] font-medium rounded-[48px] py-[16px] px-[24px] bg-transparent text-[#D5A646] border-4 outline-none border-[#D5A646]";
    case "main-orange":
      return "bg-[#D5A646] text-[#ffffff] rounded-[48px] p-[16px]";
    case "none-bg":
      return "bg-none text-[#555555] font-medium";
    case "purple" :
      return "border-4 border-[#7B399A] py-3 px-6 rounded-[48px] flex items-center gap-4 hover:bg-[#7B399A] hover:text-[#ffffff] text-[#7B399A]";
  }
}
