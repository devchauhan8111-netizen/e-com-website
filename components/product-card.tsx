"use client";
import { motion } from "motion/react";
import { inr, products } from "@/lib/demo-data";
import { useShop } from "./providers";
export function ProductCard({ p }: { p: (typeof products)[number] }) {
  const { cart, wish, add, toggle } = useShop();
  const saved = wish.includes(p.id), count = cart.filter(x => x === p.id).length;
  return <motion.article whileHover={{ y: -4 }} className="group">
    <div className="relative aspect-[3/4] overflow-hidden">
      <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-105" style={{ background: p.tone }} />
      <motion.button whileTap={{ scale: 1.3 }} onClick={() => toggle(p.id)} aria-pressed={saved} aria-label={`Wishlist ${p.name}`} className="absolute right-2 top-2 size-10 rounded-full bg-white text-xl">{saved ? "♥" : "♡"}</motion.button>
      <button onClick={() => add(p.id)} className="absolute inset-x-2 bottom-2 bg-white py-3 text-sm">{count ? `Add another (${count} in cart)` : "Add to cart"}</button>
    </div>
    <h3 className="mt-3">{p.name}</h3>
    <p className="text-sm">{inr(p.price)}{p.was > p.price && <> <s className="opacity-60">{inr(p.was)}</s> {Math.round((1 - p.price / p.was) * 100)}% off</>}</p>
  </motion.article>;
}
