'use client';
import React from "react";
import Container from "../Container";
import Image from "next/image";
import Submit from "../../public/vectors/submit.svg";
import { axiosJWT, baseUrl } from "@/utils";
import { useFormik } from "formik";
import { toast } from "react-toastify";

function Question() {

  const formik = useFormik({
    initialValues: {
      full_name: "",
      phone: "",
      email: "",
      message: ""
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

    }
  })

  return (
    <>
      <div className="relative pt-10 pb-74 w-full overflow-hidden">
        <Container>
          <div className="flex flex-col items-center justify-center gap-1.5">
            <div>
              <span className="text-[36px] font-medium">چالشی دارید؟</span>
            </div>
            <div>
              <span className="text-[24px]">
                ما اینجاییم تا به تمامی سوالات شما پاسخ بدهیم
              </span>
            </div>
          </div>
          <div className="relative w-full flex justify-center my-12">
            {/* background (darker purple) */}
            <div className="absolute top-12 right-7 w-full h-[535px] bg-[#AF87C2] rounded-3xl"></div>

            {/* foreground (lighter purple with form) */}
            <div className="relative z-10 w-full h-[555px] bg-[#F1E9F4] rounded-3xl p-12">
              {/* Example form inside */}
              <form onSubmit={formik.handleSubmit} className="grid grid-cols-2 gap-24 h-full">
                <div className="flex flex-col gap-12">
                  <div>
                    <label className="font-medium text-[20px]">
                      نام و نام خانوادگی :
                    </label>
                    <input
                      type="text"
                      placeholder="مثال : علی عزیزی"
                      className="w-full h-[57px] p-3 mt-4 bg-[#FFFFFF] rounded-[8px]"
                      spellCheck={false}
                      data-ms-editor="true"
                      value={formik.values.full_name}
                      onChange={formik.handleChange("full_name")}
                      onBlur={formik.handleBlur("full_name")}
                      required={true}
                    />
                  </div>
                  <div>
                    <label className="font-medium text-[20px]">
                      شماره تماس :
                    </label>
                    <input
                      type="text"
                      placeholder="09123456789"
                      className="w-full h-[57px] rounded-[8px] p-3 mt-4 bg-[#FFFFFF] border-[3px] border-[#7B399A]"
                      spellCheck={false}
                      data-ms-editor="true"
                      value={formik.values.phone}
                      onChange={formik.handleChange("phone")}
                      onBlur={formik.handleBlur("phone")}
                      required={true}
                    />
                  </div>
                  <div>
                    <label className="font-medium text-[20px]">ایمیل :</label>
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
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-14 pl-7">
                  <div>
                    <label className="mb-2 font-medium text-[20px]">
                      پیام :
                    </label>
                    <textarea
                      placeholder="پیام خود را بنویسید"
                      className="w-full h-[263px] rounded-2xl p-3 mt-4 bg-[#FFFFFF]"
                      spellCheck={false}
                      data-ms-editor="true"
                      value={formik.values.message}
                      onChange={formik.handleChange("message")}
                      onBlur={formik.handleBlur("message")}
                      required={true}
                    />
                  </div>
                  <div className="self-end">
                    <button
                      type="submit"
                      className="bg-[#622E7B] text-white py-3 px-10 rounded-2xl flex items-center gap-10 "
                    >
                      <span className="text-2xl font-semibold">ارسال</span>
                      <Image
                        src={Submit}
                        alt="Submit"
                        className="h-[24px] w-[24px]"
                      />
                    </button>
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
