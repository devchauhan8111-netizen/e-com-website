"use client";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { products } from "@/lib/demo-data";
import { createContext, useContext, useEffect, useState } from "react";
export type Site = { headline: string; notice: string; items: Partial<Record<string, { name: string; price: number; hidden: boolean }>>; views: Record<string, number>; adds: Record<string, number> };
const initial: Site = { headline: "Clothes that outlast the season", notice: "Demo store: products and prices are sample data", items: {}, views: {}, adds: {} };
type Shop = { site: Site; items: ((typeof products)[number] & { hidden: boolean })[]; edit(p: Partial<Site>): void; cart: string[]; wish: string[]; add(id: string): void; toggle(id: string): void };
const Ctx = createContext<Shop | null>(null);
export const useShop = () => useContext(Ctx)!;
export function Providers({ children }: { children: React.ReactNode }) {
  const [state, set] = useState({ cart: [] as string[], wish: [] as string[] });
  const [ready, setReady] = useState(false);
  useEffect(() => { try { const s = localStorage.getItem("mt-shop"); if (s) set(JSON.parse(s)); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) try { localStorage.setItem("mt-shop", JSON.stringify(state)); } catch {} }, [state, ready]);
  const [site, setSite] = useState(initial);
  const path = usePathname();
  useEffect(() => { try { const s = localStorage.getItem("mt-site"); if (s) setSite({ ...initial, ...JSON.parse(s) }); } catch {} }, []);
  useEffect(() => { if (ready && path !== "/dashboard") setSite(s => ({ ...s, views: { ...s.views, [path]: (s.views[path] ?? 0) + 1 } })); }, [path, ready]);
  useEffect(() => { if (ready) try { localStorage.setItem("mt-site", JSON.stringify(site)); } catch {} }, [site, ready]);
  const edit = (p: Partial<Site>) => setSite(s => ({ ...s, ...p }));
  const items = products.map(p => ({ ...p, hidden: false, ...site.items[p.id] }));
  const count = (id: string) => setSite(s => ({ ...s, adds: { ...s.adds, [id]: (s.adds[id] ?? 0) + 1 } }));
  const add = (id: string) => count(id) ?? set(s => ({ ...s, cart: [...s.cart, id] }));
  const toggle = (id: string) => set(s => ({ ...s, wish: s.wish.includes(id) ? s.wish.filter(x => x !== id) : [...s.wish, id] }));
  return <Ctx.Provider value={{ ...state, site, items, edit, add, toggle }}><MotionConfig reducedMotion="user">{children}</MotionConfig></Ctx.Provider>;
}
