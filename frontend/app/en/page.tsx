import About from "../en/Components/About/About";
import BrandBook from "../en/Components/BrandBook/BrandBook";
import Brands from "../en/Components/Brands/Brands";
import Comments from "../en/Components/Comment/Comments";
import Hero from "../en/Components/Hero/Hero"
import Question from "../en/Components/Question/Question";
import Service from "../en/Components/Services/Services";
import Works from "../en/Components/works/works";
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

