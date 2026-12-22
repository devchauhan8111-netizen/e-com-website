"use client";
import Link from "next/link";
import { useState } from "react";
import { useShop } from "./providers";
export function Header() {
  const { cart, wish } = useShop();
  const [open, setOpen] = useState(false);
  const links = [["Home","/"],["Men","/men"],["Women","/women"],["New Arrivals","/new-arrivals"],["Collections","/collections"],["Search","/search"],[`Wishlist (${wish.length})`,"/wishlist"],["Account","/login"],[`Cart (${cart.length})`,"/cart"]];
  return <header className="sticky top-0 z-20 bg-ivory border-b border-sand">
    <p className="bg-espresso text-ivory text-center text-sm py-2">Demo store: products and prices are sample data</p>
    <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
      <Link href="/" className="font-serif text-2xl">MAISON &amp; THREAD</Link>
      <button className="xl:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={`${open ? "flex" : "hidden"} xl:flex w-full xl:w-auto flex-col xl:flex-row gap-5 text-sm`}>
        {links.map(([t,h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{t}</Link>)}
      </nav>
    </div>
  </header>;
}
export function Footer() {
  return <footer className="bg-charcoal text-ivory px-5 py-14">
    <p className="font-serif text-3xl">Timeless fashion. Modern living.</p>
    <div className="stitch my-8 opacity-40" />
    <nav className="flex flex-wrap gap-6 text-sm">{["about","contact","faq","privacy","terms","returns"].map(h => <Link key={h} href={`/${h}`} className="capitalize">{h}</Link>)}</nav>
  </footer>;
}
