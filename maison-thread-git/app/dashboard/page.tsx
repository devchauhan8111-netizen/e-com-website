"use client";
import { useState } from "react";
import { useShop } from "@/components/providers";

const field = "bg-white text-charcoal border border-sand p-2";
const total = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);

export default function Dashboard() {
  const { site, items, cart, wish, edit } = useShop();
  const [msg, setMsg] = useState("");
  const stats = [["Page views", total(site.views)], ["Added to cart", total(site.adds)], ["In cart", cart.length], ["In wishlist", wish.length]];
  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    edit({
      headline: String(f.get("headline")), notice: String(f.get("notice")),
      items: Object.fromEntries(items.map(p => [p.id, { name: String(f.get(`n-${p.id}`)), price: Number(f.get(`p-${p.id}`)), hidden: f.has(`h-${p.id}`) }])),
    });
    setMsg("Changes saved");
  }
  return <main className="px-5 py-10 max-w-4xl mx-auto">
    <h1 className="text-4xl">Dashboard</h1>
    <p className="my-3">Changes and stats are saved in this browser only.</p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-6">{stats.map(([k, v]) => <div key={k} className="bg-mist p-4"><p className="text-3xl font-serif">{v}</p>{k}</div>)}</div>
    <h2 className="text-2xl mb-2">Views by page</h2>
    {Object.entries(site.views).map(([k, v]) => <p key={k} className="flex justify-between border-b border-sand py-1"><span>{k}</span><span>{v}</span></p>)}
    <form key={JSON.stringify([site.headline, site.notice, site.items])} onSubmit={save} className="mt-10 grid gap-3">
      <h2 className="text-2xl">Edit the site</h2>
      <label className="grid">Headline<input name="headline" required defaultValue={site.headline} className={field} /></label>
      <label className="grid">Announcement<input name="notice" defaultValue={site.notice} className={field} /></label>
      {items.map(p => <div key={p.id} className="flex flex-wrap items-center gap-3">
        <input name={`n-${p.id}`} aria-label="Product name" required defaultValue={p.name} className={field} />
        <input name={`p-${p.id}`} aria-label="Price" type="number" min="1" required defaultValue={p.price} className={`${field} w-28`} />
        <label><input name={`h-${p.id}`} type="checkbox" defaultChecked={p.hidden} /> Hide</label>
        <span className="text-sm">{site.adds[p.id] ?? 0} cart adds</span>
      </div>)}
      <button className="btn justify-self-start">Save changes</button>
      <p role="status">{msg}</p>
    </form>
  </main>;
}
