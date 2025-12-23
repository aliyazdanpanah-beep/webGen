"use client";
import { createContext, ReactNode, useContext, useState } from "react";

export interface toggle {
  children: ReactNode;
}

export interface themContext {
  isDark: boolean;
  ToggleThem: () => void;
}

export const ThemContext = createContext<themContext | undefined>(undefined);

export const ThemProvider = ({ children }: toggle) => {
  const [isDark, setIsDark] = useState(false);

  const ToggleThem = () => {
    setIsDark((prev) => !prev);
    console.log("them toggle: ", !isDark);
  };

  return (
    <ThemContext.Provider value={{ isDark, ToggleThem }}>
      {children}
    </ThemContext.Provider>
  );
};

export const useThem = () => {
  const context = useContext(ThemContext);
  if (context === undefined) {
    throw new Error("useThem must be used within a ThemProvider");
  }
  return context;
};
