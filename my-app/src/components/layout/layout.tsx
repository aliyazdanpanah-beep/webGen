"use client";

import { ThemContext, ThemProvider } from "@/context/toggle/toggle";
import Navbar from "../Navbar/navbar";
import { LangugeProvider, ParsContext } from "@/context/languge/lanContext";

interface IChildrenProp {
  children: React.ReactNode;
}

const Layout = ({ children }: IChildrenProp) => {
  return (
    <ThemProvider>
      <LangugeProvider>
        <Navbar />
        {children}
      </LangugeProvider>
    </ThemProvider>
  );
};

export default Layout;
