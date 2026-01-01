import React from "react";
import Container from "../Container";
import { FiPhone } from "react-icons/fi";
import assist from "../../public/image/assist.png";
import Image from "next/image";

function Assist() {
  return (
    <div>
      <Container>
        <div className="w-full bg-gradient-to-r from-[#9560AE] to-[#3E2848] rounded-3xl mb-52 relative">
          <div className="flex items-center justify-between py-12 px-14">
            <div className="flex flex-col items-start gap-6">
              <span className="font-medium text-[36px] text-[#ffffff] ">
                آیا درخواست همکاری دارید؟
              </span>
              <div className="py-2.5 px-5 border-2 border-[#ffffff] rounded-3xl flex items-center gap-2.5">
                <span className="text-[20px] text-[#ffffff]">
                  {" "}
                  با ما در تماس باشید
                </span>
                <FiPhone size={20} className="text-[#E4D6EA]" />
              </div>
            </div>
            {/* blur Div */}
            <div className="w-[400px] h-[100px] bg-[#D9D9D9] rounded-full blur-[120px] opacity-70" />
            <div className="absolute left-[90px] bottom-[-50px] ">
              <Image src={assist} alt="Assist" />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Assist;
