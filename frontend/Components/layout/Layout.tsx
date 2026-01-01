"use client";
import Footer from "../Footer/Footer";
// import React, { useEffect, useState } from "react";
import { navJson } from '../navbar/navbarjson'
import Navbar from "../navbar/Navbar";
import { usePathname } from "next/navigation";
import NavbarEnglish from "@/app/en/Components/navbar/Navbar";
import FooterEnglish from "@/app/en/Components/Footer/Footer";

function Layout({ children }: { children: React.ReactNode }) {
  // const [Login, SetLogin] = useState<string>("");
  // const [isLogin, SetIsLogin] = useState<boolean>(false);
  // const [Emails, SetEmails] = useState<string>("");

  // useEffect(() => {
  //   const savedToken = localStorage.getItem("token");
  //   const savedUsername = localStorage.getItem("username");
  //   const savedEmail = localStorage.getItem("Email");

  //   if (savedToken && savedUsername && savedEmail) {
  //     SetIsLogin(true);
  //     SetLogin(savedUsername);
  //     SetEmails(savedEmail);
  //   }
  // }, []);

  const pathname = usePathname();

  const isEnglish = pathname.startsWith("/en");
  const locale = isEnglish ? "en" : "fa";

  return (
  <div className="relative min-h-screen">
    <div className="absolute top-0 left-0 right-0 z-50">
      {isEnglish ? <NavbarEnglish /> : <Navbar  /> }
      
    </div>
    <div className="relative pt-[80px]">
      {children}
    </div>
      {isEnglish ? <FooterEnglish /> : <Footer />}
  </div>
  );
}

export default Layout;
