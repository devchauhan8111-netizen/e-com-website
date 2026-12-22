"use client";
import { MotionConfig } from "motion/react";
import { createContext, useContext, useEffect, useState } from "react";
type Shop = { cart: string[]; wish: string[]; add(id: string): void; toggle(id: string): void };
const Ctx = createContext<Shop | null>(null);
export const useShop = () => useContext(Ctx)!;
export function Providers({ children }: { children: React.ReactNode }) {
  const [state, set] = useState({ cart: [] as string[], wish: [] as string[] });
  const [ready, setReady] = useState(false);
  useEffect(() => { try { const s = localStorage.getItem("mt-shop"); if (s) set(JSON.parse(s)); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) try { localStorage.setItem("mt-shop", JSON.stringify(state)); } catch {} }, [state, ready]);
  const add = (id: string) => set(s => ({ ...s, cart: [...s.cart, id] }));
  const toggle = (id: string) => set(s => ({ ...s, wish: s.wish.includes(id) ? s.wish.filter(x => x !== id) : [...s.wish, id] }));
  return <Ctx.Provider value={{ ...state, add, toggle }}><MotionConfig reducedMotion="user">{children}</MotionConfig></Ctx.Provider>;
}
