"use client";
import { createContext, useContext, type ReactNode } from "react";

type PresentationCtx = {
  isPresentation: boolean;
  toggle: () => void;
  current: number;
  total: number;
  goTo: (i: number) => void;
};

const Ctx = createContext<PresentationCtx>({
  isPresentation: false,
  toggle: () => {},
  current: 0,
  total: 0,
  goTo: () => {},
});

export function usePresentation() {
  return useContext(Ctx);
}

export function PresentationProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={{ isPresentation: false, toggle: () => {}, current: 0, total: 0, goTo: () => {} }}>{children}</Ctx.Provider>;
}

export function PresentationToggle() {
  return null;
}
