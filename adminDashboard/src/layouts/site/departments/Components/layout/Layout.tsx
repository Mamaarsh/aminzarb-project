"use client";
import Footer from "../Footer/Footer";
// import React, { useEffect, useState } from "react";
import Navbar from "../Navbar";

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

  return (
  <div className="relative">
    <Navbar />
        {children}
    <Footer />
  </div>
  );
}

export default Layout;
