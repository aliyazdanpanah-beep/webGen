"use client";
import { createContext, ReactNode, useContext, useState } from "react";

export interface languge {
  children: ReactNode;
}

export interface lanContext {
  isPars: boolean;
  change: () => void;
}

export const ParsContext = createContext<lanContext | undefined>(undefined);

export const LangugeProvider = ({ children }: languge) => {
  const [isPars, setIsPars] = useState(false);

  const change = () => {
    setIsPars((prev) => !prev);
    console.log("them toggle: ", !isPars);
  };

  return (
    <ParsContext.Provider value={{ isPars, change }}>
      {children}
    </ParsContext.Provider>
  );
};

export const usePars = () => {
  const context = useContext(ParsContext);
  if (context === undefined) {
    throw new Error("useThem must be used within a ThemProvider");
  }
  return context;
};
