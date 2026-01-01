import About from "@/Components/About/About";
import BrandBook from "@/Components/BrandBook/BrandBook";
import Brands from "@/Components/Brands/Brands";
import Comments from "@/Components/Comment/Comments";
import Hero from "@/Components/Hero/Hero";
import Question from "@/Components/Question/Question";
import Service from "@/Components/Services/Services";
import Works from "@/Components/works/works";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // استایل‌های پیش‌فرض

export default function Home() {
  return (
    <>
      <Hero />
      <Service />
      <Works />
      <BrandBook />
      <About />
      <Comments />
      <Brands />
      <Question />
      <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={true}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
    </>
  );
}

