"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { ProductCard } from "@/components/product-card";
import { useShop } from "@/components/providers";
import { products } from "@/lib/demo-data";
function Row({ title, items }: { title: string; items: typeof products }) {
  return <section className="px-5 py-16"><h2 className="text-3xl mb-8">{title}</h2>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{items.map(p => <ProductCard key={p.id} p={p} />)}</div></section>;
}
function Band({ title, text, href, cta, className }: Record<"title"|"text"|"href"|"cta"|"className", string>) {
  return <section className={`px-5 py-20 text-center ${className}`}><h2 className="text-4xl">{title}</h2><p className="my-5">{text}</p><Link className="btn" href={href}>{cta}</Link></section>;
}
export default function Home() {
  const { site, items } = useShop();
  const shown = items.filter(p => !p.hidden);
  return <main>
    <section className="bg-espresso text-ivory px-5 py-28 lg:py-44">
      <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-5xl lg:text-8xl max-w-5xl">{site.headline}</motion.h1>
      <div className="stitch my-10" /><p className="mb-8 text-lg">Timeless fashion. Modern living.</p>
      <div className="flex flex-wrap gap-4"><Link className="btn" href="/men">Shop Men</Link><Link className="btn" href="/women">Shop Women</Link></div>
    </section>
    <section className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-sand">
      {["Men","Women","Clothing","Footwear","Accessories"].map(c => <Link key={c} href={`/${c.toLowerCase()}`} className="bg-mist px-5 py-14 font-serif text-2xl hover:bg-ivory last:col-span-2 lg:last:col-span-1">{c}</Link>)}
    </section>
    <Row title="New arrivals" items={shown.filter(p => !p.trending)} />
    <Row title="Trending now" items={shown.filter(p => p.trending)} />
    <Band title="The Linen Edit" text="Breathable pieces in ivory and sand for long, warm days." href="/collections" cta="Shop by collection" className="bg-sand" />
    <Band title="Join the Thread Club" text="Member rewards are on the way." href="/thread-club" cta="About the club" className="bg-charcoal text-ivory" />
    <Band title="Not sure what to wear?" text="An AI style assistant is planned." href="/style-assistant" cta="Meet the assistant" className="bg-mist" />
  </main>;
}
