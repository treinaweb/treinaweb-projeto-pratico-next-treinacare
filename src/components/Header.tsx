import { Menu } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
     <div className="flex justify-between items-center mb-6">
      <h1 className="text-h1 font-extrabold selected-none drop-shadow-sm">
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl
       shadow bg-[#e6f7f1] text-[#2b6f71] font-bold text-lg
       tracking-tight">
        <Link href="/">TreinaCare</Link>
        <svg className="w-5 h-5 ml-1 text-[#2b6f71]" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18s-6-4.35-6-9.14C4 5.61 6.24 4 8.09 4c1.13 0 2.13.62 2.66 1.57C11.78 4.62 12.78 4 13.91 4 15.76 4 18 5.61 18 8.86 18 13.65 10 18 10 18z"/></svg>
      </span>
      </h1>
      <div className="bg-white p-3 rounded-full">
        <button className="flex items-center justify-center">
          <Menu className="h-6 w-6 text-[#000000]" />
        </button>
      </div>
    </div>
  )
}