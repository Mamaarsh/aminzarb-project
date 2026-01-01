import React from "react";
import { FaPlus } from "react-icons/fa6";

function toPersianNumber(num: number): string {
  return num.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
}


function Amar({ ragham, title }: { ragham: number; title: string }) {
  return (
    <div className="flex flex-col justify-center items-center gap-2">
      <div className="flex items-center gap-2">
        <span className="text-[36px] font-medium">{toPersianNumber(ragham)}</span>
        <FaPlus size={36} className="text-[#7b399a]" />
      </div>
      <div className="font-medium text-[24px] text-[#AF87C2]">{title}</div>
    </div>
  );
}

export default Amar;
