// "use client";
import { ReactNode } from "react";
import { ThemProvider } from "../toggle/toggle";

export const Providers = ({ children }: { children: ReactNode }) => {
  return <ThemProvider> {children} </ThemProvider>;
};
