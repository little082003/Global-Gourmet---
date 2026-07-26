import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Global Gourmet - อาหารขึ้นชื่อรอบโลก | FutureSkill Project",
  description: "เว็บแอปพลิเคชันแนะนำอาหารขึ้นชื่อจากทั่วทุกมุมโลก จำแนกตามประเทศ รวบรวมส่วนผสม วิธีทำ และสถิติด้านโภชนาการ โดยใช้ Next.js, Tailwind CSS และ DummyJSON API",
  keywords: "global gourmet, world cuisines, famous dishes, recipe wiki, nextjs, tailwindcss, futureskill, dummyjson",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th" className="h-full">
      <body className="min-h-full flex flex-col bg-stone-950 text-stone-100 antialiased gourmet-bg-pattern">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <footer className="glass-panel border-t border-stone-800/80 py-6 text-center text-xs text-stone-500">
          <p>© 2026 Global Gourmet — Developed for FutureSkill Next.js Class Project</p>
          <p className="mt-1 text-stone-600 font-mono text-[11px]">Powered by Next.js App Router, Tailwind CSS & DummyJSON API</p>
        </footer>
      </body>
    </html>
  );
}
