import React from "react";
import CommentImage from "../../public/image/commentPng.png";
import Image from "next/image";
import Container from "../Container";
import SwiperComments from "./SwiperComments";

function Comments() {
  return (
    <div className="relative pt-10 w-full overflow-hidden">
      <Container>
        <div className="flex flex-col items-center justify-center gap-4">
          <div className=" relative ">
            <Image
              src={CommentImage}
              alt="CommentImage"
              className="object-cover object-center"
            />
            <span className="text-[36px] font-medium absolute bottom-4 right-6 ">
              نظرات مشتریان ما
            </span>
          </div>
          <div>
            <span className="text-[24px]">
              از نگاه کسانی که با ما همراه بوده‌اند...
            </span>
          </div>
        </div>
        <div className="mt-32 h-full">
          <SwiperComments />
        </div>
      </Container>
    </div>
  );
}

export default Comments;
