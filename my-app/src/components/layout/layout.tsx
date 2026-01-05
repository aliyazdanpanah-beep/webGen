"use client";

import { Lalezar } from 'next/font/google';
import { ThemContext, ThemProvider } from "@/context/toggle/toggle";
import Navbar from "../Navbar/navbar";
import { LangugeProvider, ParsContext } from "@/context/languge/lanContext";
import ChangeLan from "../lanButon/lanButton";

interface IChildrenProp {
  children: React.ReactNode;
}

const lalezar = Lalezar({
  subsets: ['arabic', 'latin'],
  weight: '400',
  variable: '--font-lalezar',
});

const Layout = ({ children }: IChildrenProp) => {
  return (
    <ThemProvider>
      <LangugeProvider>
        {/* استفاده از variable برای کنترل CSS Variable */}
        <div className={lalezar.variable} style={{ fontFamily: 'var(--font-lalezar), sans-serif' }}>
          <Navbar />
          <ChangeLan />
          {children}
        </div>
      </LangugeProvider>
    </ThemProvider>
  );
};

export default Layout;