"use client";
import React from "react";
import Container from "../Container";
import Image from "next/image";
import Submit from "../../../../public/vectors/submit.svg";
import { axiosJWT, baseUrl } from "@/utils";
import { useFormik } from "formik";
import { toast } from "react-toastify";

function Question() {
  const formik = useFormik({
    initialValues: {
      full_name: "",
      phone: "",
      email: "",
      message: "",
    },
    onSubmit: async (values, { resetForm }) => {
      try {
        const response = await axiosJWT.post(`${baseUrl}/contact/`, values);
        if (response.status === 201 || response.status === 200) {
          toast("درخواست شما ارسال شد کارشناسان در حال بررسی درخواست هستند", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            theme: "light",
          });
          console.log("پیام با موفقیت ارسال شد:", response.data);
          resetForm();
          // می‌تونی اینجا پیام موفقیت یا نوتیفیکیشن هم نمایش بدی
        } else {
          console.error("ارسال ناموفق بود:", response.status);
        }
      } catch (error) {
        console.error("خطا در ارسال پیام:", error);
      }
    },
  });

  return (
    <>
      <div className="relative pt-10 pb-74 w-full overflow-hidden">
        <Container>
          <div className="flex flex-col items-center justify-center gap-1.5">
            <div>
              <span className="text-[36px] font-medium">
                ?Do you have a challenge
              </span>
            </div>
            <div>
              <span className="text-[24px]">
                We are here to answer all your questions.
              </span>
            </div>
          </div>
          <div className="relative w-full flex justify-center my-12">
            {/* background (darker purple) */}
            <div className="absolute top-12 right-7 w-full h-[535px] bg-[#AF87C2] rounded-3xl"></div>

            {/* foreground (lighter purple with form) */}
            <div className="relative z-10 w-full h-[555px] bg-[#F1E9F4] rounded-3xl p-12">
              {/* Example form inside */}
              <form
                onSubmit={formik.handleSubmit}
                className="grid grid-cols-2 gap-24 h-full text-left"
              >
                <div className="flex flex-col gap-14 pl-7">
                  <div>
                    <label className="mb-2 font-medium text-[20px]">
                      : Massage
                    </label>
                    <textarea
                      placeholder="Write your message..."
                      className="w-full h-[263px] rounded-xl p-3 mt-4 bg-[#FFFFFF]"
                      spellCheck={false}
                      data-ms-editor="true"
                      value={formik.values.message}
                      onChange={formik.handleChange("message")}
                      onBlur={formik.handleBlur("message")}
                      dir="ltr"
                    />
                  </div>
                  <div className="self-start">
                    <button
                      type="submit"
                      className="bg-[#622E7B] text-white py-3 px-10 rounded-xl flex items-center gap-10 "
                    >
                      <Image
                        src={Submit}
                        alt="Submit"
                        className="h-[24px] w-[24px]"
                      />
                      <span className="text-2xl font-semibold">send</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-12">
                  <div>
                    <label className="font-medium text-[20px]">: Name</label>
                    <input
                      type="text"
                      placeholder="example : Ali Azizi"
                      className="w-full h-[57px] p-3 mt-4 bg-[#FFFFFF] rounded-[8px]"
                      spellCheck={false}
                      data-ms-editor="true"
                      value={formik.values.full_name}
                      onChange={formik.handleChange("full_name")}
                      onBlur={formik.handleBlur("full_name")}
                      required={true}
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-[20px]">: Phone</label>
                    <input
                      type="text"
                      placeholder="example : 021-9383204"
                      className="w-full h-[57px] rounded-[8px] p-3 mt-4 bg-[#FFFFFF] border-[3px] border-[#7B399A]"
                      spellCheck={false}
                      data-ms-editor="true"
                      value={formik.values.phone}
                      onChange={formik.handleChange("phone")}
                      onBlur={formik.handleBlur("phone")}
                      required={true}
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-[20px]">: Email</label>
                    <input
                      type="email"
                      placeholder="aliazizi12@gmail.com"
                      className="w-full h-[57px] p-3 mt-4 bg-[#FFFFFF] rounded-[8px]"
                      spellCheck={false}
                      data-ms-editor="true"
                      value={formik.values.email}
                      onChange={formik.handleChange("email")}
                      onBlur={formik.handleBlur("email")}
                      required={true}
                      dir="ltr"
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </Container>

        <div className="absolute w-[25vw] h-[25vw] min-w-[100px] bottom-[50px] right-[1vw] rounded-full opacity-70 blur-[100px] z-[-1] bg-[#D7C2E0]/40" />
      </div>
    </>
  );
}

export default Question;
