import "@fontsource/playfair-display/400.css";
import "@fontsource/inter/400.css";
import "./globals.css";
import { Header, Footer } from "@/components/chrome";
import { Providers } from "@/components/providers";
export const metadata = { title: "MAISON & THREAD", description: "Timeless fashion. Modern living." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><body><Providers><Header />{children}<Footer /></Providers></body></html>;
}
