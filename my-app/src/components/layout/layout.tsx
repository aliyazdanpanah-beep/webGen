"use client";

import { ThemContext, ThemProvider } from "@/context/toggle/toggle";
import Navbar from "../Navbar/navbar";

interface IChildrenProp {
  children: React.ReactNode;
}

const Layout = ({ children }: IChildrenProp) => {
  return (
    <ThemProvider>
      <Navbar />
      {children}
    </ThemProvider>
  );
};

export default Layout;
