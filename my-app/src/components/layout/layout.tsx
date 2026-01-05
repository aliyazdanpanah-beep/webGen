"use client";

import { Lalezar } from "next/font/google";
import { ThemContext, ThemProvider } from "@/context/toggle/toggle";
import Navbar from "../Navbar/navbar";
import { LangugeProvider, ParsContext } from "@/context/languge/lanContext";
import ChangeLan from "../lanButon/lanButton";
import AOSProvider from "../aos/aos";

interface IChildrenProp {
  children: React.ReactNode;
}

const lalezar = Lalezar({
  subsets: ["arabic", "latin"],
  weight: "400",
  variable: "--font-lalezar",
});

const Layout = ({ children }: IChildrenProp) => {
  return (
    <ThemProvider>
      <LangugeProvider>
        <AOSProvider>
          <div
            className={lalezar.variable}
            style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
          >
            <Navbar />
            <ChangeLan />
            {children}
          </div>
        </AOSProvider>
      </LangugeProvider>
    </ThemProvider>
  );
};

export default Layout;
